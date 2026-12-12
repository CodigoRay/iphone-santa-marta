# iPhone Santa Marta

Sitio editorial y catálogo de iPhone para iPhone Santa Marta, Santa Marta, Colombia.

## Experiencia

- Navegación principal y subnavegación de modelos.
- Presentación editorial con escenas de producto.
- Selector entre generaciones 15, 16, 17 y 18.
- Navegación a páginas individuales por variante.
- Apartados de diseño, cámaras y acabados.
- Selector de colores de referencia (no cambia las fotografías del equipo).
- Categorías: nuevos, usados como nuevos, reacondicionados y de exhibición.
- Inventario con filtros por condición.
- Página compartible por unidad: \`/iphone/unidad/[slug]\`.
- Comparador visual de generaciones.
- Enlaces de consulta por WhatsApp.
- Diseño responsive y animaciones de entrada con GSAP.

## Referencias visuales

La arquitectura de navegación y narrativa toma como referencia los patrones públicos de:
- https://www.apple.com/co/
- https://www.apple.com/co/iphone/
- https://www.apple.com/co/iphone-18-pro/

La marca, textos, estructura y estilos del proyecto son propios. No se reutiliza código, logotipos ni material gráfico propietario de Apple.

## Inventario

El inventario inicial está vacío deliberadamente. No se muestran precios, baterías ni estados ficticios.

La estructura de datos de una unidad se define en \`src/lib/catalog.ts\`. Al agregar unidades reales a \`inventory\`, la página principal las muestra y cada una obtiene una URL individual. La conexión a base de datos y el panel administrativo todavía no están implementados; no se simula que la administración ya es persistente.

Las fotografías que vienen en la configuración son referencias de los modelos y no fotos de unidades específicas. Deben sustituirse por fotografías y videos propios para cada equipo publicado.

## WhatsApp

Define esta variable en Vercel:

- \`NEXT_PUBLIC_WHATSAPP_NUMBER\`: número en formato internacional, solo dígitos. Para Colombia empieza por \`57\`.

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

Vercel puede desplegar directamente el repositorio \`CodigoRay/iphone-santa-marta\` desde la rama \`main\`. Cada push genera un nuevo despliegue si el proyecto ya está conectado.
