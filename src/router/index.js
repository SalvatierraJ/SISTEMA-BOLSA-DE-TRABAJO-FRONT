import { createRouter, createWebHistory } from "vue-router";
//Layouts
import MainLayout from "@/layouts/MainLayout.vue";
//import AdminLayout from '@/layouts/AdminLayout.vue';
//User
import Home from "@/pages/user/Home.vue";
import Internships from "@/pages/user/Internships.vue";
import InternshipDetail from "@/pages/user/InternshipDetail.vue";
import Companies from "@/pages/user/Companies.vue";
import CompanyDetail from "@/components/user/UI/CompanyDetail.vue";
import FAQ from "@/components/user/UI/FAQ.vue";
import Curriculum from "@/pages/user/Curriculum.vue";
import Testimonials from "@/components/user/UI/TestimonialsPage.vue";
import Profile from "@/pages/user/Profile.vue";
import { useAuthStore } from "@/stores/auth.js"; // Importa el store de auth
//ADM
import AppLayout from "@/layouts/admin/AppLayout.vue";

//Testeo
import Test from "@/pages/test.vue";

// Puedes descomentar e importar los demás igual
//import Curriculum from '@/components/admin/UI/Curriculum.vue';
// import Login from '@/login/P_Login.vue';

// import Resume from '@/pages/resume/P_Resume.vue';

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", component: Home, meta: { title: "Inicio" } },
      {
        path: "internships",
        component: Internships,
        meta: { title: "Pasantías" },
      },
      {
        path: "internships/:id",
        component: InternshipDetail,
        meta: { title: "Detalle de Pasantía" },
      },
      { path: "companies", component: Companies, meta: { title: "Empresas" } },
      {
        path: "companies/:id",
        component: CompanyDetail,
        meta: { title: "Detalle de empresas" },
      },
      {
        path: "testimonials",
        component: Testimonials,
        meta: { title: "Testimonios" },
      },
      { path: "faq", component: FAQ, meta: { title: "Preguntas Frecuentes" } },
      {
        path: "curriculum",
        component: Curriculum,
        meta: { title: "Currículum" },
      },
      { path: "profile", component: Profile, meta: { title: "Perfil" } },
      { path: "test", component: Test, meta: { title: "Prueba" } },
    ],
  },

  {
    path: "/admin",
    component: AppLayout,
    meta: { title: "Administración" },
    children: [
      {
        path: "/admin",
        name: "dashboard",
        component: () => import("@/pages/admin/Admin.vue"),
      },
      {
        path: "/Empresas",
        name: "Empresas",
        component: () => import("@/pages/admin/companies.vue"),
      },
      {
        path: "/Trabajos",
        name: "Trabajos",
        component: () => import("@/pages/admin/Jobs.vue"),
      },
      {
        path: "/Usuarios",
        name: "Usuarios",
        component: () => import("@/pages/admin/users.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  document.title = to.meta.title || "Bolsa de Trabajo Utepsa";
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const isAuthenticated = localStorage.getItem("token") !== null;
  const rol =
    localStorage.getItem("rol") !== null ? localStorage.getItem("rol") : null;
  //verifica si necesita admin
  if (requiresAuth && !isAuthenticated) {
    return next("/");
  }
  let userRole = null;
  if (isAuthenticated) {
    const auth = useAuthStore();
    // Se asume que fetchUser es asíncrono y retorna un objeto con datos (por ejemplo, { data: { rol } }).
    try {
      userRole = localStorage.getItem("rol");
    } catch (error) {
      console.error("Error al obtener los datos del usuario", error);
      // En caso de error, se puede redirigir a login o simplemente limpiar la sesión.
      return next("/");
    }
  }
  // Verifica si la ruta tiene restricciones de rol
  const allowedRoles = to.meta.allowedRoles;
  if (allowedRoles && allowedRoles.length > 0) {
    // Si no hay rol o el rol del usuario no está en la lista permitida, redirige
    if (!userRole || !allowedRoles.includes(userRole)) {
      return next("/"); // O redirigir a una página de "acceso denegado"
    }
  }

  // Si pasa todas las validaciones, continúa la navegación
  return next();
});

export default router;
