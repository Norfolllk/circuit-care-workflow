# Circuit Care Workflow

Eres un desarrollador senior. Construye la app "Electriwork" REPLICANDO TAL CUAL el HTML adjunto, que son el prototipo funcional de referencia en donde esta unificado tanto:

- Electriwork_Sitio_publico → sitio público + login (páginas, textos, diseño industrial, animaciones, banner de cookies, botones de acceso demo).

- Electriwork_Portales → portales internos y portal del cliente (ábrelo con ?r=tec, ?r=jef, ?r=ase, ?r=adm o ?r=cli&n=1008).

Reglas:

1. Stack: React + Vite + TypeScript + Tailwind + shadcn/ui + recharts + lucide-react. Todo en español de Ecuador, zona horaria America/Guayaquil, moneda USD.

2. Replica EXACTAMENTE el estilo visual: diseño, paleta, tipografías, tarjetas, botones y animaciones; el menú lateral por secciones de cada rol; los dashboards; órdenes con pestañas de filtro; el formulario trifásico de 7 pestañas con todos sus campos; revisión, presupuestos y entrega; el informe por secciones según el rol; calendario; horario y asistencia; permisos y ausencias; accesos y permisos; perfil; notificaciones de la campana; la tarjeta de detalle al hacer clic en una fila; la barra fija inferior del flujo de trabajo; y el portal del cliente de 7 pestañas.

3. Respeta permisos por rol: el técnico y el jefe NUNCA ven precios; la asesora ve venta pero no costo; solo el administrador ve costo y margen; el cliente no ve técnico, observaciones internas ni costos.

4. FASE A (ahora): hazlo todo funcional con datos de ejemplo locales (los mismos del prototipo) y sin base de datos; mantén la lógica de estados, validaciones, historial y notificaciones del prototipo. Divide el código en componentes y archivos ordenados por módulo.

5. No inventes funciones ni cambies textos del prototipo. Si no estás seguro de algo, pregúntame antes de decidir.

6. Al terminar, dame una lista de qué replicaste, qué quedó parcial y qué falta. La FASE B (PostgreSQL: Auth, RLS, Storage) la haremos después con prompts por pasos.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/affb8177-1593-4a1d-bf6e-44fd0c1ca487).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
