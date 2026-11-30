---
title: "Kalender 2027 - Naturstemninger fra Jylland"
draft: false
showDate: false
image: "/uploads/calendar-2027/kalender-2027-00-forside.jpg"
description: "Tolv stemningsfulde naturfotografier fra Danmark – trykt på kraftigt 250 g/m² kunstpapir i A4-format. Klar til ophæng og med gratis fragt i DK og EU."
---

<div class="mockup-container">
  <div class="cal-slider">
    <!-- Forside og 12 måneder -->
    <img src="/uploads/calendar-2027/kalender-2027-00-forside.jpg" class="cal-slide is-active" alt="Kalender 2027 Forside" loading="eager">
    <img src="/uploads/calendar-2027/kalender-2027-01.jpg" class="cal-slide" alt="Januar" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-02.jpg" class="cal-slide" alt="Februar" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-03.jpg" class="cal-slide" alt="Marts" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-04.jpg" class="cal-slide" alt="April" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-05.jpg" class="cal-slide" alt="Maj" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-06.jpg" class="cal-slide" alt="Juni" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-07.jpg" class="cal-slide" alt="Juli" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-08.jpg" class="cal-slide" alt="August" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-09.jpg" class="cal-slide" alt="September" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-10.jpg" class="cal-slide" alt="Oktober" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-11.jpg" class="cal-slide" alt="November" loading="lazy">
    <img src="/uploads/calendar-2027/kalender-2027-12.jpg" class="cal-slide" alt="December" loading="lazy">
  </div>
</div>

<h2 class="calendar-subhead">Et helt år med ro på væggen</h2>
<p class="intro">
Bring årstidernes ro med indenfor. Tolv stemningsfulde naturfotografier fra de stille morgentimer ved Mariager Fjord, Lille Vildmose og den jyske vestkyst – trykt på kraftigt 250 g/m² kunstpapir i A4-format (30,5 × 20,3 cm), der giver væggen et roligt, nordisk udtryk måned for måned.
</p>

<!-- Købsknapper - Pris via shortcode -->
<div class="print-options-top">
  <a href="/calendar2027_1" class="btn-primary">
    Køb 1 stk. ({{< price "calendar" >}} kr)
  </a>
  <a href="/calendar2027_2" class="btn-primary-highlight">
    <span class="badge-inline">Giv en, behold en</span>
    Køb 2 stk. ({{< price "calendar2" >}} kr samlet)
  </a>
</div>

<!-- Fragt & Print-info -->
<div class="product-highlights">
  <div class="highlight-item">
    <span class="highlight-icon">📜</span>
    <span>250 g/m² kunstpapir (A4)</span>
  </div>
  <div class="highlight-item">
    <span class="highlight-icon">📱</span>
    <span>Betal nemt med MobilePay eller kort</span>
  </div>
  <div class="highlight-item">
    <span class="highlight-icon">🚚</span>
    <span>Gratis fragt (DK & EU)</span>
  </div>
  <div class="highlight-item">
    <span class="highlight-icon">🎄</span>
    <span>Bestil senest 13. dec. for levering inden jul</span>
  </div>
</div>

<style>
/* Afstand mellem slideshow og overskrift */
.mockup-container {
  margin-bottom: 28px;
}

.calendar-subhead {
  margin: 0 0 10px 0;
  font-size: 1.45rem;
  font-weight: 600;
  line-height: 1.3;
}

/* Slideshow Styling */
.cal-slider {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  background: #0e1a27;
}
.cal-slide {
  width: 100%;
  height: auto;
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 1.2s ease-in-out;
}
.cal-slide:first-child {
  position: relative;
}
.cal-slide.is-active {
  opacity: 1;
  z-index: 2;
}

/* Købsknapper layout & blikfang */
.print-options-top {
  display: flex;
  gap: 12px;
  margin: 20px 0 16px 0;
}

.btn-primary, .btn-primary-highlight {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 14px 16px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  text-align: center;
  transition: all 0.2s ease;
}

.btn-primary {
  background-color: #2b3648 !important;
  color: #ffffff !important;
  border: 1px solid #4a5568 !important;
}

.btn-primary-highlight {
  background-color: #2563eb !important;
  color: #ffffff !important;
  border: none !important;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);
}

.badge-inline {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: rgba(255, 255, 255, 0.25);
  padding: 2px 8px;
  border-radius: 10px;
  margin-bottom: 4px;
}

/* Fragt boks styling */
.product-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin: 16px 0 24px 0;
  padding: 12px 14px;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.88rem;
  color: #a0aec0;
  white-space: nowrap;
}

/* Lyst tema tilpasning */
html[data-theme="light"] .product-highlights,
body.light-mode .product-highlights {
  background-color: #f8fafc !important;
  border-color: #e2e8f0 !important;
}
html[data-theme="light"] .highlight-item,
body.light-mode .highlight-item {
  color: #4a5568 !important;
}
html[data-theme="light"] .btn-primary,
body.light-mode .btn-primary {
  background-color: #ffffff !important;
  color: #0e1a27 !important;
  border: 1px solid #cbd5e1 !important;
}

@media screen and (max-width: 600px) {
  .print-options-top {
    flex-direction: column;
  }
  .product-highlights {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 12px;
  }
  .highlight-item {
    white-space: normal;
    font-size: 0.82rem;
    line-height: 1.25;
  }
}
</style>

<h2>En betænksom gave – eller et pusterum til din egen væg</h2>
<p>
Leder du efter en personlig julegave til sommerhuset, til én der holder af dansk natur og rolig indretning, eller til friluftsmennesket, der elsker at færdes ude i al slags vejr? Kalenderen er skabt som et lille kunsttryk, man har glæde af 365 dage i træk – uden store skemaer, der stjæler opmærksomheden fra billederne.
</p>
<p>
Netop derfor har jeg lavet en samlet pris ved køb af to stk. ({{< price "calendar2" >}} kr.): Giv den ene væk som en personlig julegave, og behold den anden til din egen væg.
</p>

<h2>Årets gang i den danske natur</h2>
<p>Målet med billederne i denne kalender er at viderebringe stemningen ude fra naturen igennem et helt år, fanget på mange af mine absolutte yndlingssteder her i Jylland.</p>
<p>Rejsen gennem året spænder bredt: Fra de stille, tågede morgener i Skjern Enge til den voldsomme naturkræft under en orkan i Hirtshals. Du vil opleve biderende sne og frost, fredfyldte aftener ved Mariager Fjord, farverige efterårsmorgener i Lille Vildmose og det vidstrakte, næsten ørkenlignende landskab ved Råbjerg Mile nær Skagen.</p>

<hr>

<h2>Kvalitet og organisk udtryk</h2>
<ul>
  <li><strong>250 g/
