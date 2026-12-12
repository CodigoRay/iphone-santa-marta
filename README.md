# iPhone Santa Marta

Showroom editorial y catálogo especializado en iPhone para Santa Marta, Colombia.

## Experiencia de producto

- Navegación principal y secundaria enfocada exclusivamente en iPhone.
- Portada editorial con generaciones y variantes.
- Selector de generaciones y versiones: Normal, Plus, Pro y Pro Max cuando el modelo existe.
- Secciones visuales de diseño, cámaras y acabados.
- Selectores interactivos de colores por modelo exacto.
- Página individual por variante: \`/iphone/[slug]\`.
- Comparador de dos modelos exactos con especificaciones técnicas.
- Fichas compartibles por unidad física: \`/iphone/unidad/[slug]\`.
- Inventario con filtros por condición.
- Consulta comercial por WhatsApp.
- Responsive design y animaciones GSAP.

## Modelos del comparador

Los datos de comparación están en \`iphoneModels\` dentro de \`src/lib/catalog.ts\`. Incluye 13 modelos:

- iPhone 15, 15 Plus, 15 Pro y 15 Pro Max.
- iPhone 16, 16 Plus, 16 Pro y 16 Pro Max.
- iPhone 17, 17 Pro y 17 Pro Max.
- iPhone 18 Pro y 18 Pro Max.

No se agregan iPhone 17 Plus ni iPhone 18 estándar porque no figuran en la gama oficial de Apple consultada a diciembre de 2026. El comparador utiliza el nombre de la variante elegida, no un nombre aproximado por generación.

Los datos técnicos resumen pantalla, frecuencia, chip, cámaras, materiales, capacidades, colores, peso, dimensiones y resistencia. Cada ficha enlaza a la especificación del fabricante.

## Selectores de color

Cada página de modelo tiene su propia paleta oficial de acabados y un selector interactivo. El cambio de color actualiza la previsualización de la imagen.

La previsualización usa filtros sobre una imagen de referencia; no sustituye una imagen oficial de cada acabado ni las fotografías reales de la unidad anunciada.

## Inventario

El inventario inicial permanece vacío deliberadamente. No se muestran precios, baterías ni estados ficticios.

La estructura de datos de una unidad se define en \`CatalogUnit\` dentro de \`src/lib/catalog.ts\`. Las fotografías y videos de cada teléfono deberán corresponder al equipo físico publicado.

La conexión a base de datos y el panel administrativo aún no están implementados.

## Fuentes de especificaciones

Cada entrada de \`iphoneModels\` incluye su enlace oficial de Apple. Las páginas principales incluyen:
- https://support.apple.com/es-co/111831
- https://support.apple.com/es-co/111830
- https://support.apple.com/es-co/111829
- https://support.apple.com/es-co/111828
- https://support.apple.com/es-co/121029
- https://support.apple.com/es-co/121030
- https://support.apple.com/es-co/121031
- https://support.apple.com/es-co/121032
- https://support.apple.com/es-co/125090
- https://support.apple.com/es-co/125091
- https://www.apple.com/co/iphone-18-pro/specs/

## WhatsApp

Configura en Vercel:
- \`NEXT_PUBLIC_WHATSAPP_NUMBER\`: número de WhatsApp en formato internacional, solo dígitos. Para Colombia comienza por \`57\`.

## Desarrollo y despliegue

Requisitos: Node.js 22.x.

\`\`\`bash
npm install
npm run dev
\`\`\`

Para compilar:

\`\`\`bash
npm run build
\`\`\`

Vercel puede desplegar el repositorio \`CodigoRay/iphone-santa-marta\` desde la rama \`main\`. Cada push activa un despliegue cuando el proyecto está conectado.
