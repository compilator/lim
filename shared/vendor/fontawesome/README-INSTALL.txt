Font Awesome Free 7 — local install for Layered Interface Method (LIM)

Expected layout (already prepared when using the project bundle):

  assets/vendor/fontawesome/
    css/all.min.css
    webfonts/fa-brands-400.woff2
    webfonts/fa-regular-400.woff2
    webfonts/fa-solid-900.woff2
    webfonts/fa-v4compatibility.woff2
    LICENSE.txt
    README-INSTALL.txt

If these files are missing, download Font Awesome Free 7 (web) from:

  https://fontawesome.com/download
  or
  https://github.com/FortAwesome/Font-Awesome/releases

From the extracted folder `fontawesome-free-7.x.x-web/`:

  1. Copy `css/all.min.css` → `assets/vendor/fontawesome/css/all.min.css`
  2. Copy all files from `webfonts/` → `assets/vendor/fontawesome/webfonts/`
  3. Optionally copy `LICENSE.txt` into `assets/vendor/fontawesome/`

Do not use Font Awesome CDN v5.
Do not mix multiple FA versions.
HTML already links:

  <link rel="stylesheet" href="assets/vendor/fontawesome/css/all.min.css">

(from interface pages use `../assets/vendor/fontawesome/css/all.min.css`)
