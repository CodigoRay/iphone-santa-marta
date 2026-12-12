# iPhone Santa Marta

Showroom inmersivo para descubrir la colección de iPhone Pro y Pro Max. Desarrollado con Next.js, React Three Fiber, Three.js, GSAP y Lenis.

## Estado del proyecto

Primera fase de interfaz:
- Portada cinematográfica con escenario metálico.
- Modelos 3D procedurales e interactivos.
- Selector de generaciones y versiones Pro / Pro Max.
- Vista ampliada con rotación y zoom.
- Secciones de condiciones y contacto.
- Diseño adaptable a móviles.

El catálogo y las fichas de unidades reales todavía están en preparación. Los modelos 3D son ilustrativos; sustituirlos por modelos de producto exactos y fotografías/vídeos de cada unidad forma parte de la siguiente fase.

## Despliegue recomendado: Vercel

1. Entra en https://vercel.com/new.
2. Importa el repositorio \`CodigoRay/iphone-santa-marta\`.
3. Selecciona Next.js como framework (Vercel suele detectarlo automáticamente).
4. Usa el directorio raíz \`./\`.
5. Configura Node.js 22.x si Vercel no lo selecciona automáticamente.
6. En Environment Variables, añade:
   - \`NEXT_PUBLIC_WHATSAPP_NUMBER\`: número de WhatsApp en formato internacional, solo dígitos, por ejemplo \`57XXXXXXXXXX\`.
7. Pulsa Deploy.

Cada push nuevo a la rama \`main\` generará un nuevo despliegue de producción cuando el repositorio esté conectado al proyecto de Vercel.

## Dominio

Vercel asignará un dominio inicial con el nombre del proyecto, sujeto a disponibilidad. En Settings → Domains puedes añadir o cambiar el dominio \`*.vercel.app\` cuando esté libre.

## Desarrollo local opcional

Se puede trabajar completamente desde GitHub + Vercel. Para ejecutar localmente:

\`\`\`bash
npm install
cp .env.example .env.local
npm run dev
\`\`\`

Abre http://localhost:3000.

## Scripts

- \`npm run dev\` — desarrollo.
- \`npm run build\` — compilación de producción.
- \`npm run start\` — servidor de producción.
- \`npm run lint\` — ESLint.
