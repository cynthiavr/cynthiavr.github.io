# Portafolio de Cynthia Valdivieso

Portafolio personal construido con HTML, CSS y JavaScript a partir de la plantilla
[vCard de codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio) (licencia MIT).

## Contenido

- **Sobre mí:** perfil profesional, servicios y herramientas.
- **Currículum:** formación, experiencia y habilidades.
- **Portafolio:** proyectos de Power Platform, SharePoint y web.
- **Contacto:** WhatsApp, correo, teléfono y ubicación. El CV se comparte directamente con las empresas interesadas.

La paleta de colores sigue [Nord](https://www.nordtheme.com/) (Polar Night, Snow Storm,
Frost y Aurora). La interfaz tiene un tratamiento tipo terminal con círculos, acentos
de color Nord y bordes inspirados en las ventanas de COSMIC Desktop. La tipografía es
**Odin Rounded** (Frank Hemmekam, free for personal & commercial use), servida
localmente en WOFF2. Los iconos son SVG en línea y los logos de herramientas están en
`assets/images/logos/`, así que el sitio no depende de un CDN. El fondo tiene un efecto
de partículas y brillos suaves en `assets/js/glow.js`.

## Estructura

```text
.
├── index.html
├── assets/
│   ├── css/style.css
│   ├── css/theme.css
│   ├── js/script.js
│   ├── js/glow.js
│   ├── fonts/
│   │   ├── OdinRounded-Regular.woff2
│   │   ├── OdinRounded-Bold.woff2
│   │   ├── NerdwandMono-*.woff2
│   │   └── LICENSE-NerdwandMono.txt
│   ├── images/
│   │   ├── avatar-cynthia.jpg
│   │   ├── favicon.svg
│   │   ├── logos/
│   │   └── projects/
└── GUIA-GITHUB-PAGES.md
```

## Ver el sitio en local

```bash
cd ~/vcard-personal-portfolio
python3 -m http.server 8000
```

Abre <http://localhost:8000>. No abras `index.html` con doble clic: algunos recursos
necesitan servirse por HTTP.

## Personalizar

- **Textos y secciones:** `index.html`.
- **Colores:** variables al inicio de `assets/css/style.css` (bloque `:root`).
- **Tipografía:** Odin Rounded se declara en `assets/css/theme.css` con Regular/Bold.
  `theme.css` también contiene los tamaños +2 px, los círculos de color, el tratamiento
  tipo terminal y los bordes COSMIC.
- **Foto:** reemplaza `assets/images/avatar-cynthia.jpg` manteniendo el mismo nombre.
- **Proyectos:** cambia las imágenes en `assets/images/projects/` y edita las tarjetas
  dentro de `<ul class="project-list">`.

## Publicar en GitHub Pages

Sigue la guía paso a paso en [GUIA-GITHUB-PAGES.md](./GUIA-GITHUB-PAGES.md).

## Créditos

Plantilla original: [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) · MIT.

Tipografía: Odin Rounded, Copyright (c) 2013 Frank Hemmekam, free for personal and
commercial use.

Nerdwand Mono, Copyright (c) 2026 Tanguy VIVIER, SIL Open Font License 1.1.
La licencia completa está en `assets/fonts/LICENSE-NerdwandMono.txt`.
