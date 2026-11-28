# Consulta de notas · Inteligencia Artificial SN2 (Unilibre)

Página donde cada estudiante escribe su cédula y ve sus notas del tercer corte con la retroalimentación de cada actividad.

- `index.html`: la página (GitHub Pages).
- `apps-script/Code.gs`: el servicio que lee la hoja de Google y responde solo las notas de la cédula consultada.

Las notas **no** están en este repositorio: viven en una hoja de Google privada (pestañas `notas` y `final`).

## Puesta en marcha
1. En la hoja de Google: Extensiones > Apps Script, pegar el código y cargar los datos.
2. Implementar > Nueva implementación > Aplicación web · Ejecutar como: Yo · Acceso: Cualquier persona.
3. Copiar la URL `/exec` y pegarla en `index.html` en la constante `API`.
4. Settings > Pages > Deploy from branch `main` / root.
