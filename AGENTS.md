# Directrices de Proyecto — Mecano Aventura Kids

## Calidad Visual y Representación de Manos / Personajes
- **Prohibido usar primitivas SVG geométricas toscas ("tubos/salchichas") para anatomía humana.** No construir manos juntando dedos rectangulares cerrados encima de una palma plana ni generando costuras, escalones o esquinas cuadradas en nudillos y base del pulgar.
- Si se ilustran manos de guía mecanográfica (o si un diseño pide SVG):
  - Mantener silueta anatómica continua y orgánica (membranas interdigitales suaves entre dedos, arco metacarpiano real, pulgar naciendo desde la eminencia tenar junto a la muñeca, y dedos ahusados naturalmente).
  - La iluminación pedagógica debe centrarse de forma limpia y nítida en la **yema del dedo activo** (sin emborronar todo el dedo ni despegarlo de la palma con saltos artificiales).
  - Si una ilustración generada (PNG/WebP de alta calidad con yemas calibradas mediante puntos CSS/SVG limpios) logra mayor realismo o claridad infantil que un SVG manual, conservar o generar ilustraciones orgánicas reales en lugar de degradar la calidad visual.
- **Comparativa obligatoria antes de borrar assets:** Nunca eliminar imágenes funcionales existentes tras sustituirlas sin inspeccionar lado a lado original vs reemplazo a escala real en pantalla completa.

## Compatibilidad de Ejecución (Doble Clic `file://` + HTTP)
- El juego debe funcionar **al instante abriendo `index.html` con doble clic (`file://`)** en Edge/Chrome sin exigir servidores ni terminal al usuario final, además de soportar `http://` / `https://`.
- Tras modificar archivos en `/js/`, regenerar siempre `js/app.bundle.js` (`node scripts/build-bundle.mjs`) y verificar en navegador automatizado tanto `file:///.../index.html` como `http://`.
