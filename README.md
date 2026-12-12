# iPhone Santa Marta

Showroom de iPhone con estética oscura y metálica, visor 3D transparente e interactivo, selección por generaciones y categorías de estado.

## Primera fase de interfaz

- Portada cinematográfica y navegación adaptable.
- Visor 3D de Sketchfab con fondo transparente, giro automático pausado y rotación manual con mouse o dedo.
- Modelos 3D separados para Pro y Pro Max en las generaciones 15, 16, 17 y 18.
- Créditos de modelos 3D agrupados en un apartado discreto del pie de página.
- Parámetros del visor ajustados para ocultar barras de información y controles, y solicitar la eliminación de la marca de agua.
- Vista ampliada 3D.
- Tarjetas interactivas de condición: nuevos, usados como nuevos, reacondicionados y exhibición.
- Transiciones de entrada y desplazamiento suave.

## Créditos de modelos 3D

Los modelos son recreaciones independientes publicadas en Sketchfab bajo Creative Commons Attribution. No son archivos oficiales de Apple:

| Versión | Creador | Fuente |
|---|---|---|
| iPhone 15 Pro | Sketcher | https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3 |
| iPhone 15 Pro Max | MajdyModels | https://sketchfab.com/3d-models/iphone-15-pro-max-5b7b35513a154ac69619dc2b2fe15686 |
| iPhone 16 Pro | tranminhluan | https://sketchfab.com/3d-models/iphone-16-pro-96be8c7e49fa4f949855db3e7f2e64e0 |
| iPhone 16 Pro Max | MajdyModels | https://sketchfab.com/3d-models/iphone-16-pro-max-41a071ae12794b668502f58d1e0fd1a3 |
| iPhone 17 Pro | Ranguel | https://sketchfab.com/3d-models/iphone-17-pro-4541aa8a28324b33a2baaf81d263aaec |
| iPhone 17 Pro Max | Ranguel | https://sketchfab.com/3d-models/phone-17-pro-max-66809964eff043a39d553c3795995008 |
| iPhone 18 Pro | Ranguel | https://sketchfab.com/3d-models/iphone-18-277f42d6bdd14cf08b47079311575ecb |
| iPhone 18 Pro Max | Ranguel | https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03 |

Los modelos de iPhone 18 Pro y 18 Pro Max son conceptuales/no oficiales. La representación 3D es ilustrativa y no sustituye las fotos o videos de la unidad real que se publique.

Sketchfab sirve el visor en un iframe transparente con interacción de giro. La transparencia se configura con \`transparent=1\`; el giro automático se configura con \`autospin\`. La atribución se conserva en el apartado discreto de créditos del pie de página. Sketchfab reserva la eliminación completa de la marca de agua (white label) para planes Premium o Enterprise; por eso el parámetro ui_watermark=0 puede no aplicarse en planes inferiores.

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

## Desarrollo local opcional

Se puede trabajar con GitHub + Vercel sin ejecutar el sitio localmente. Para ejecutar localmente:

\`\`\`bash
npm install
cp .env.example .env.local
npm run dev
\`\`\`

Abre http://localhost:3000.
