# iPhone Santa Marta

Showroom inmersivo de iPhone con escena 3D propia, estética oscura y metálica y navegación por generaciones.

## Visor 3D propio

La web ya no depende de Sketchfab ni carga modelos dentro de iframes externos. El dispositivo se construye en código con Three.js y React Three Fiber y se renderiza en un Canvas WebGL transparente integrado en el diseño.

Características del modelo original:
- Chasis metálico redondeado con panel trasero de vidrio.
- Módulo de cámaras con lentes, anillos y flash.
- Pantalla frontal con Dynamic Island y gráfica abstracta.
- Botones laterales, bandas de antena y puerto inferior.
- Iluminación, reflejos, sombras de contacto y flotación suave.
- Giro automático y rotación manual con mouse o tacto.
- Vista ampliada con zoom.
- Escenas locales: no hay marca de agua, iframe ni dependencia de un visor de terceros.

La geometría es una representación original de referencia, no un archivo CAD oficial de Apple ni una réplica dimensional certificada. Las características y el aspecto exactos de cada unidad real se publicarán en su ficha con fotos y videos propios.

## Tecnologías

- Next.js 16
- React 19
- Three.js
- React Three Fiber 9
- Drei 10
- GSAP y Lenis

## Despliegue en Vercel

1. Importa \`CodigoRay/iphone-santa-marta\` en https://vercel.com/new.
2. Framework: Next.js.
3. Root Directory: \`./\`.
4. Node.js: 22.x.
5. Variable opcional:
   - \`NEXT_PUBLIC_WHATSAPP_NUMBER\`: número internacional de WhatsApp, solo dígitos.
6. Ejecuta Deploy.

Cada push a \`main\` generará un nuevo despliegue cuando el repo esté conectado a Vercel.

## Desarrollo local opcional

\`\`\`bash
npm install
cp .env.example .env.local
npm run dev
\`\`\`

Abre http://localhost:3000.
