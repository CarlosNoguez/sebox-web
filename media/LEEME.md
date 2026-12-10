Video de la página: `sebox-demo.mp4` (H.264, 1920x1080, 25 s) y su portada `sebox-demo.jpg`.

Para cambiarlo: exportar el nuevo desde el artifact de Motion, guardarlo con el mismo nombre y volver a sacar la portada
(`ffmpeg -ss 1.2 -i sebox-demo.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 3 sebox-demo.jpg`).

Si falta el .mp4, el workflow de la página quita el bloque del video y publica igual.
