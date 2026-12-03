# Guía: publicar el portafolio en GitHub Pages

Esta guía asume que el proyecto ya está personalizado en
`/home/cynthiav/vcard-personal-portfolio`.

> **Nota sobre `sudo`:** clona y trabaja **sin** `sudo`. Si usas `sudo git clone`, la
> carpeta queda propiedad de `root` y después no podrás editar archivos ni hacer
> `git push` con tu usuario. Si ya lo hiciste con `sudo`, corrige los permisos con
> `sudo chown -R $USER:$USER ~/vcard-personal-portfolio`.

---

## 1. Crear el repositorio en GitHub

Entra a <https://github.com/new> y crea un repositorio:

- **Nombre:** `portfolio` (o el que prefieras).
- **Visibilidad:** `Public` (GitHub Pages gratis requiere repositorio público).
- **No** marques "Add a README", "Add .gitignore" ni "Choose a license": el proyecto
  ya tiene archivos.

Si tienes GitHub CLI instalado, puedes crearlo y subir todo en un solo paso:

```bash
gh auth login
cd ~/vcard-personal-portfolio
gh repo create portfolio --public --source=. --remote=origin --push
```

Si usas la web, continúa con el paso 2.

---

## 2. Conectar tu repositorio y subir el código

El proyecto fue clonado desde la plantilla original, así que primero hay que cambiar
el remoto:

```bash
cd ~/vcard-personal-portfolio

# Ver el remoto actual (apunta a codewithsadee)
git remote -v

# Quitar el remoto de la plantilla y poner el tuyo
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git

# Asegurar la rama principal
git branch -M main
```

Configura tu identidad si es la primera vez que usas Git en esta máquina:

```bash
git config --global user.name "Cynthia Valdivieso"
git config --global user.email "cynthiaval18.97@gmail.com"
```

Revisa y confirma los cambios:

```bash
git status
git add .
git commit -m "Personaliza portafolio con datos, proyectos y paleta Nord"
git push -u origin main
```

Si GitHub pide contraseña, usa un **Personal Access Token** (no la contraseña de tu
cuenta): <https://github.com/settings/tokens> → *Generate new token (classic)* →
permiso `repo`.

---

## 3. Activar GitHub Pages

1. Abre tu repositorio en GitHub.
2. Ve a **Settings** → **Pages** (menú lateral).
3. En **Build and deployment** → **Source**, elige **Deploy from a branch**.
4. En **Branch**, selecciona `main` y la carpeta `/ (root)`.
5. Pulsa **Save**.
6. Espera 1–2 minutos y recarga la página. GitHub mostrará la URL publicada.

La dirección será una de estas:

| Nombre del repositorio | URL del sitio |
| --- | --- |
| `portfolio` | `https://TU-USUARIO.github.io/portfolio/` |
| `TU-USUARIO.github.io` | `https://TU-USUARIO.github.io/` |

> Si quieres la URL corta `https://TU-USUARIO.github.io/`, renombra el repositorio a
> `TU-USUARIO.github.io` en **Settings** → **General** → **Rename**.

---

## 4. Actualizar el sitio más adelante

Cada vez que cambies textos, imágenes o estilos:

```bash
cd ~/vcard-personal-portfolio
git add .
git commit -m "Actualiza el portafolio"
git push
```

GitHub Pages vuelve a publicar automáticamente en uno o dos minutos. No necesitas
volver a entrar a Settings.

---

## 5. Comprobar antes de publicar

```bash
cd ~/vcard-personal-portfolio
python3 -m http.server 8000
```

Abre <http://localhost:8000> y revisa:

- La foto y el nombre en la barra lateral.
- Las cuatro pestañas: Sobre mí, Currículum, Portafolio y Contacto.
- Que los enlaces de WhatsApp, correo y teléfono abran la app correcta.
- Que el botón de descarga del CV funcione.

---

## 6. Problemas comunes

**La página muestra 404.**
Espera un par de minutos. Verifica en **Settings → Pages** que la rama sea `main` y la
carpeta `/ (root)`. Si el repositorio es privado, GitHub Pages no está disponible en el
plan gratuito.

**Se ve el sitio pero sin estilos o sin imágenes.**
Las rutas deben ser relativas (`./assets/...`). Revisa que hayas subido la carpeta
`assets/` completa y que mayúsculas/minúsculas de los nombres coincidan (GitHub Pages
distingue mayúsculas).

**El correo o WhatsApp no abren.**
En el computador, `mailto:` y `https://wa.me/...` dependen de la app configurada. En el
celular abren directamente. Comprueba los enlaces en `index.html`.

**Quiero usar un dominio propio.**
En **Settings → Pages → Custom domain** escribe tu dominio y crea el registro `CNAME`
que GitHub te indique en tu proveedor de DNS.

**La foto no cambia.**
El navegador guarda la imagen en caché. Fuerza la recarga con `Ctrl + Shift + R` o
cambia el nombre del archivo y actualiza la ruta en `index.html`.

---

## 7. Licencia y créditos

La plantilla original es de [codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio)
y tiene licencia MIT; puedes conservar el archivo `LICENSE`. El contenido personal
(fotos, textos, CV y capturas de proyectos) es tuyo.
