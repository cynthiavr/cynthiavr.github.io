# Portafolio de Cynthia Valdivieso

Portafolio personal construido con HTML, CSS y JavaScript a partir de la plantilla
[vCard de codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio) (licencia MIT).

## Contenido

- **Sobre mí:** perfil profesional, servicios y herramientas.
- **Currículum:** formación y experiencia.
- **Portafolio:** proyectos de Power Platform, SharePoint y web.
- **Contacto:** WhatsApp, correo, teléfono y ubicación. El CV se comparte directamente con las empresas interesadas.
- **Idiomas del sitio:** español en la raíz (`/`) e inglés en `/en/`, con un selector ES/EN en la barra de navegación.

La paleta de colores sigue [Nord](https://www.nordtheme.com/) (Polar Night, Snow Storm,
Frost y Aurora). La interfaz tiene un tratamiento tipo terminal con círculos, acentos
de color Nord y bordes inspirados en las ventanas de COSMIC Desktop. La tipografía es
**Chillax** (Indian Type Foundry / Fontshare, free for personal & commercial use),
servida localmente en WOFF2. Los iconos son SVG en línea y los logos de herramientas están en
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
│   │   ├── Chillax-Light.woff2
│   │   ├── Chillax-Medium.woff2
│   │   ├── Chillax-Semibold.woff2
│   │   ├── Chillax-Bold.woff2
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
- **Tipografía:** Chillax se declara en `assets/css/theme.css` con Light, Medium,
  Semibold y Bold. `theme.css` también contiene la escala de tamaños, los círculos de
  color, el tratamiento tipo terminal y los bordes COSMIC.
- **Foto:** reemplaza `assets/images/avatar-cynthia.jpg` manteniendo el mismo nombre.
- **Proyectos:** cambia las imágenes en `assets/images/projects/` y edita las tarjetas
  dentro de `<ul class="project-list">`.

## Publicar en GitHub Pages

Sigue la guía paso a paso en [GUIA-GITHUB-PAGES.md](./GUIA-GITHUB-PAGES.md).

## Créditos

Plantilla original: [codewithsadee/vcard-personal-portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) · MIT.

Tipografía: Chillax, Copyright 2019-2021 Indian Type Foundry, free for personal and
commercial use (https://fontshare.com/terms).

Nerdwand Mono, Copyright (c) 2026 Tanguy VIVIER, SIL Open Font License 1.1.
La licencia completa está en `assets/fonts/LICENSE-NerdwandMono.txt`.
