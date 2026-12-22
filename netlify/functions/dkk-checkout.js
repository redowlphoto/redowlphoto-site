// Priserne holdes synkrone med dkk-blokken i data/prices.yaml
const PRICES = {
  privat: { label: "Privat", tier_1_4: 100, tier_5_9: 75, tier_10_plus: 50 },
  foreninger: { label: "Foreninger", tier_1_4: 300, tier_5_9: 200, tier_10_plus: 150 },
  erhverv: { label: "Erhverv", tier_1_4: 900, tier_5_9: 600, tier_10_plus: 500 },
};

const ALLOWED_ORIGIN_RE = /^https:\/\/((www\.)?redowlphoto\.dk|[a-z0-9-]+--[a-z0-9-]+\.netlify\.app)$/i;
const SAFE_BACK_PATH_RE = /^\/dkk\/[a-z0-9/_-]*$/i;

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  };
}

function calcTier(qty, customer) {
  if (qty >= 10) return { unitPrice: customer.tier_10_plus, tierLabel: "10+ stk." };
  if (qty >= 5) return { unitPrice: customer.tier_5_9, tierLabel: "5–9 stk." };
  return { unitPrice: customer.tier_1_4, tierLabel: "1–4 stk." };
}

// Stripe begrænser hver metadata-værdi til 500 tegn og maks. 50 nøgler
function chunkList(items, maxLen = 480, maxChunks = 40) {
  const chunks = [];
  let current = "";
  for (const item of items) {
    const next = current ? `${current}, ${item}` : item;
    if (next.length > maxLen) {
      if (current) chunks.push(current);
      if (chunks.length >= maxChunks) {
        current = "";
        break;
      }
      current = item.slice(0, maxLen);
    } else {
      current = next;
    }
  }
  if (current && chunks.length < maxChunks) chunks.push(current);
  return chunks;
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Kun POST er tilladt." });
  }

  const stripeKey = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!stripeKey) {
    console.error("Mangler STRIPE_SECRET_KEY i Netlify Environment variables.");
    return json(500, { error: "Betaling er ikke konfigureret korrekt endnu." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch (_) {
    return json(400, { error: "Ugyldig forespørgsel." });
  }

  const customerType = String(payload.customerType || "").trim();
  const customer = PRICES[customerType];
  if (!customer) {
    return json(400, { error: "Ukendt kundetype." });
  }

  let prefix = String(payload.prefix || "").trim().replace(/^\/+/, "");
  if (!prefix || prefix.includes("..")) {
    return json(400, { error: "Manglende eller ugyldig gallerimappe." });
  }
  if (!prefix.endsWith("/")) prefix += "/";

  const rawKeys = Array.isArray(payload.keys) ? payload.keys : [];
  const uniqueKeys = [
    ...new Set(
      rawKeys
        .map((k) => (typeof k === "string" ? k.trim() : ""))
        .filter((k) => k && !k.includes("..") && k.startsWith(prefix))
    ),
  ];

  if (!uniqueKeys.length) {
    return json(400, { error: "Kurven er tom." });
  }
  if (uniqueKeys.length > 250) {
    return json(400, { error: "For mange billeder i én ordre." });
  }

  const galleryTitle = String(payload.galleryTitle || "DKK-galleri").trim().slice(0, 120);
  const rawPath = String(payload.galleryPath || "").trim();
  const backPath = SAFE_BACK_PATH_RE.test(rawPath) ? rawPath : "/dkk/";

  const reqOrigin = (event.headers.origin || event.headers.Origin || "").replace(/\/+$/, "");
  const baseUrl = ALLOWED_ORIGIN_RE.test(reqOrigin) ? reqOrigin : "https://redowlphoto.dk";

  // Verificér at alle valgte billeder faktisk findes i galleriet på R2
  let imageMap;
  try {
    const listRes = await fetch(
      "https://dkk.redowlphoto.dk/api/list?prefix=" + encodeURIComponent(prefix)
    );
    if (!listRes.ok) throw new Error("R2 list HTTP " + listRes.status);
    const listData = await listRes.json();
    const imgs = Array.isArray(listData.images) ? listData.images : [];
    imageMap = new Map(imgs.map((img) => [img.key, img]));
  } catch (err) {
    console.error("Kunne ikke verificere billeder mod R2:", err);
    return json(502, { error: "Kunne ikke verificere billedlisten lige nu. Prøv igen." });
  }

  const selected = [];
  for (const key of uniqueKeys) {
    const img = imageMap.get(key);
    if (!img) {
      return json(400, { error: "Et af de valgte billeder blev ikke fundet i galleriet." });
    }
    selected.push(img);
  }

  const qty = selected.length;
  const { unitPrice, tierLabel } = calcTier(qty, customer);
  const total = qty * unitPrice;
  const unitAmountOre = Math.round(unitPrice * 100);
  const qtyWord = qty === 1 ? "billede" : "billeder";

  const fileChunks = chunkList(selected.map((img) => img.name));
  const meta = {
    prefix: prefix.slice(0, 480),
    gallery_title: galleryTitle.slice(0, 480),
    gallery_path: backPath.slice(0, 480),
    customer_type: customer.label,
    qty: String(qty),
    tier: tierLabel,
    unit_price_dkk: String(unitPrice),
    total_dkk: String(total),
  };
  fileChunks.forEach((chunk, i) => {
    meta[`images_${i + 1}`] = chunk;
  });

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("locale", "da");
  params.set("line_items[0][price_data][currency]", "dkk");
  params.set("line_items[0][price_data][unit_amount]", String(unitAmountOre));
  params.set(
    "line_items[0][price_data][product_data][name]",
    `DKK-billeder i fuld opløsning (${customer.label}, ${tierLabel})`.slice(0, 200)
  );
  params.set(
    "line_items[0][price_data][product_data][description]",
    `${galleryTitle} – ${qty} ${qtyWord}`.slice(0, 480)
  );
  params.set("line_items[0][quantity]", String(qty));
  params.set(
    "payment_intent_data[description]",
    `${galleryTitle} – ${qty} ${qtyWord} (${customer.label})`.slice(0, 300)
  );
  params.set(
    "success_url",
    `${baseUrl}/dkk/tak/?session_id={CHECKOUT_SESSION_ID}&prefix=${encodeURIComponent(prefix)}&back=${encodeURIComponent(backPath)}`
  );
  params.set("cancel_url", `${baseUrl}${backPath}`);

  for (const [k, v] of Object.entries(meta)) {
    params.set(`metadata[${k}]`, v);
    params.set(`payment_intent_data[metadata][${k}]`, v);
  }

  // Note ved betalingsknappen om digitalt produkt (gælder alle kundetyper)
  params.set(
    "custom_text[submit][message]",
    "Digitalt produkt: Billederne leveres som download i fuld opløsning via et download link. Da produktet er digitalt, gælder der ingen retur- eller fortrydelsesret, når leveringen er påbegyndt."
  );

  if (customerType === "foreninger" || customerType === "erhverv") {
    // Obligatorisk faktureringsadresse + firma-/foreningsnavn og valgfrit CVR
    params.set("billing_address_collection", "required");

    params.set("custom_fields[0][key]", "organisation");
    params.set("custom_fields[0][label][type]", "custom");
    params.set(
      "custom_fields[0][label][custom]",
      customerType === "erhverv" ? "Firmanavn" : "Foreningsnavn"
    );
    params.set("custom_fields[0][type]", "text");
    params.set("custom_fields[0][optional]", "false");

    params.set("custom_fields[1][key]", "cvr");
    params.set("custom_fields[1][label][type]", "custom");
    params.set("custom_fields[1][label][custom]", "CVR-nummer");
    params.set("custom_fields[1][type]", "text");
    params.set("custom_fields[1][optional]", "true");
  } else {
    // Valgfrit navn, postadresse og telefonnummer for private (maks. 3 custom_fields i Stripe)
    params.set("custom_fields[0][key]", "navn");
    params.set("custom_fields[0][label][type]", "custom");
    params.set("custom_fields[0][label][custom]", "Navn");
    params.set("custom_fields[0][type]", "text");
    params.set("custom_fields[0][optional]", "true");

    params.set("custom_fields[1][key]", "adresse");
    params.set("custom_fields[1][label][type]", "custom");
    params.set("custom_fields[1][label][custom]", "Postadresse (vej, postnr., by)");
    params.set("custom_fields[1][type]", "text");
    params.set("custom_fields[1][optional]", "true");

    params.set("custom_fields[2][key]", "telefon");
    params.set("custom_fields[2][label][type]", "custom");
    params.set("custom_fields[2][label][custom]", "Telefonnummer");
    params.set("custom_fields[2][type]", "text");
    params.set("custom_fields[2][optional]", "true");
  }

  try {
    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });
    const session = await stripeRes.json();
    if (!stripeRes.ok || !session.url) {
      console.error("Stripe Checkout fejl:", session.error || session);
      return json(502, {
        error: "Kunne ikke oprette betalingssiden hos Stripe lige nu. Prøv igen.",
      });
    }
    return json(200, { url: session.url });
  } catch (err) {
    console.error("Netværksfejl mod Stripe:", err);
    return json(502, { error: "Kunne ikke kontakte Stripe lige nu. Prøv igen." });
  }
};
