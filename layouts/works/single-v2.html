{{ define "main" }}
<div class="ro-wrap">
  <h1>{{ .Title }}</h1>
  <div class="ro-meta">
    {{ with .Params.location }}{{ . }} · {{ end }}{{ .Date | time.Format "January 2, 2006" }}
  </div>

  {{ $img := false }}
  {{ with .Resources.GetMatch (printf "*%s" (path.Base .Params.cover.image)) }}{{ $img = . }}{{ end }}
  {{ if $img }}
    {{ $w1200 := $img.Resize "1200x q85" }}
    {{ $w2000 := $img.Resize "2000x q85" }}
    <figure class="ro-figure">
      {{ with .Params.print_url }}
        <a href="{{ . }}" target="_blank" rel="noopener noreferrer">
      {{ end }}

        <img
          src="{{ $w1200.RelPermalink }}"
          srcset="{{ $w1200.RelPermalink }} 1200w, {{ $w2000.RelPermalink }} 2000w"
          sizes="(max-width: 1200px) 100vw, 1200px"
          alt="{{ .Params.cover.alt }}"
          loading="eager" decoding="async">

      {{ with .Params.print_url }}
        </a>
      {{ end }}

      {{ with .Params.caption }}
        <figcaption class="ro-cap">{{ . | markdownify }}</figcaption>
      {{ end }}
    </figure>
  {{ end }}

  {{ if .Content }}
    <div class="ro-content" style="margin-top: 1.75rem;">
      {{ .Content }}
    </div>
  {{ end }}

  <div class="ro-related" style="margin-top: 2.5rem;">
    <h2>Related Works</h2>
    <div class="ro-grid">
      {{ partial "related-works.html" . }}
    </div>
  </div>
</div>
{{ end }}
