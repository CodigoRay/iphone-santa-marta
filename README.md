# iPhone Santa Marta

Showroom de iPhone con estética oscura y metálica, fotografías de producto de referencia, exploración por generaciones y categorías de estado.

## Primera fase de interfaz

- Portada cinematográfica y navegación adaptable.
- Fotografías de referencia de los iPhone 15 Pro, 16 Pro, 17 Pro y 18 Pro.
- Selector Pro / Pro Max y cambio de generación.
- Vista ampliada de la fotografía del modelo.
- Tarjetas de condición interactivas: nuevos, usados como nuevos, reacondicionados y exhibición.
- Ventanas informativas por condición y consulta de disponibilidad mediante WhatsApp.
- Transiciones de entrada y desplazamiento suave.

Las fotografías actuales representan el diseño del modelo, no una unidad específica en venta. Las fotos y videos propios de cada unidad se integrarán en su ficha cuando se implemente el inventario. Antes de usar imágenes de terceros comercialmente, conviene sustituirlas por fotografías propias o recursos con permiso de uso.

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

Se puede trabajar con GitHub + Vercel sin ejecutar el sitio localmente. Para ejecutar localmente:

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
