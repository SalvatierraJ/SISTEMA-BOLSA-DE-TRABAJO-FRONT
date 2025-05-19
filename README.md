
# Frontend - Bolsa de Trabajo UTEPSA

Este proyecto es el frontend de la plataforma **Bolsa de Trabajo de UTEPSA**, desarrollado en **Vue 3** con tecnologías modernas como **Pinia**, **TailwindCSS**, **PrimeVue** y **Auth0** para autenticación social. Permite la interacción entre estudiantes, empresas y administradores a través de una SPA conectada a una API RESTful en Laravel.

---

## Tecnologías principales

- **Vue 3** + **Vite**
- **Vue Router**
- **Pinia** para gestión de estado
- **TailwindCSS** última versión
- **PrimeVue** (UI Kit)
- **Auth0** + JWT para login social
- **Axios** para consumo de API
- Integración con microfrontend para el CV

---

## Instalación y ejecución

1. Clona el repositorio:

```bash

git clone https://github.com/UTEPSADESARROLLOSISTEMAS/SISTEMA-BOLSA-DE-TRABAJO-FRONT.git

cd SISTEMA-BOLSA-DE-TRABAJO-FRONT

```

2. Instala las dependencias:

```bash

npm install

```

3. Ejecuta el servidor de desarrollo:

```bash

npm run dev

```

---

##Variables de entorno (`.env.example`)

```env

VITE_API_URL=http://sistema-bolsa-de-trabajo-backend.test/api/

VITE_MICROFRONTEND_URL="http://localhost:3000"

VITE_AUTH0_DOMAIN=utepsa.us.auth0.com

VITE_AUTH0_CLIENT_ID=CkPtlmJZQmNsQQ68d8TdJmKKV01xroOx

```

Crea tu archivo `.env` basado en el `.env.example` para conectar con el backend Laravel y Auth0.

---

## Autenticación con Auth0 + JWT

El frontend utiliza Auth0 para login social (Google, GitHub, etc.) y JWT para acceder a rutas protegidas de la API. Ejemplo de flujo:

```ts

async loginToBackend(auth0Token) {

    const res = await api.post("/auth/social-login", { token: auth0Token });

    this.token = res.data.token;

    this.user = res.data.user;


    localStorage.setItem("token", this.token);

    localStorage.setItem("Rol", this.user.rol);

    api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;

}

```

Las rutas están protegidas según el rol (`Estudiante` o `Administrador`) mediante guardas en `router/index.js`.

---

## Estructura del proyecto

```bash

src/

├── assets/

├── composables/           # Funciones reutilizables (composables Vue)

├── components/

│   ├── admin/             # Componentes de administración

│   └── user/              # Componentes del estudiante

├── layouts/               # Vistas maestras (admin / público)

├── pages/                 # Páginas principales (divididas por rol)

├── router/                # Configuración de rutas y guardas

├── services/              # Módulos Axios / API

├── stores/                # Pinia (manejo de autenticación, trabajos, etc.)

├── App.vue

├── main.js

└── style.css              # Tailwind base

```

---

## Rutas principales

El sistema está dividido por roles:

### Estudiantes (`/`)

- `/` → Home
- `/internships` → Ver pasantías
- `/jobs` → Ver trabajos
- `/companies` → Empresas
- `/curriculum` → Subir CV
- `/testimonials` → Testimonios
- `/faq` → Preguntas frecuentes
- `/profile` → Perfil del estudiante

### Administradores (`/admin`)

- `/admin` → Dashboard
- `/empresas` → Gestión de empresas
- `/trabajos` → Gestión de trabajos
- `/usuarios` → Gestión de cuentas
- `/sectores` → Sectores laborales
- `/Testimonios-Utepsa` → Testimonios institucionales
- `/configuracion-landing` → Configuración de la página de inicio
- `/Cuentas-Administrativas` → Roles

El acceso a rutas está protegido con metadata en `router/index.js`, incluyendo `requiresAuth` y `allowedRoles`.

---

## Gestión del estado (Pinia)

Los datos como el token JWT, usuario logueado y entidad seleccionada se manejan en stores como `authStore`, `jobStore`, etc., persistiendo en `localStorage`.

---

## Composición y componentes

- **UI reusables**: todos los componentes están organizados por carpeta según rol
- **Diálogos**, **popups**, **cards**, y formularios están desacoplados por módulos
- Se usan componentes de PrimeVue como `Dialog`, `Toast`, `InputText`, `DataTable`, etc.

---

## Estilos y diseño

- Se utiliza **TailwindCSS** con clases utilitarias
- **Responsive Design** aplicado
- El diseño general sigue la línea de **componentes dinámicos**, **colores institucionales** y accesibilidad básica

---

## Contacto

utepsadesarrollosistemas@gmail.com

Interno: 2410

Proyecto académico para la Universidad Tecnológica Privada de Santa Cruz — UTEPSA

---

## Licencia

MIT © 2025 — Proyecto educativo sin fines comerciales.
