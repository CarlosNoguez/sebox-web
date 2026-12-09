# SeBox: página de presentación

Página pública de [SeBox](https://carlosnoguez.github.io/sebox-web/), contención reversible para probar programas dudosos en Windows 10 y 11.

El código del programa está en otro repositorio, privado. Acá solo están la página, el video y las versiones para descargar.

## Cómo se publica

- **La página:** cada push a `main` la publica en GitHub Pages (`.github/workflows/pages.yml`).
- **Las versiones:** las crea el repositorio del programa al etiquetar `vX.Y.Z`. Cada release trae el instalador y su SHA-256. Al publicarse, la página se vuelve a armar y el botón de descarga apunta a la versión nueva. Las pre-releases (`v2.4.0-beta.1`) no aparecen en la página.
- **El video:** `media/sebox-camara-07.mp4` y su portada `media/sebox-camara-07.jpg`. Si falta el `.mp4`, la página se publica sin la sección del video.

## Probar en local

```powershell
python -m http.server 8080
```

y abrir http://localhost:8080. En local el instalador da 404: lo agrega el workflow.

## Antes de que sea público de verdad

Completar `[PRECIO]`, `[TITULAR]` y `[EMAIL]` en `index.html` y en `LICENSE`, y crear la variable del repo `SEBOX_PUBLICO` = `si`. Desde ese momento el workflow no publica si queda algún marcador.
