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

//apis
import { useAuthStore } from "@/stores/auth";
//ADM
import Admin from "@/pages/admin/Admin.vue";
import Dashboard from "@/components/admin/UI/Dashboard.vue";
import CompanyForm from "@/components/admin/UI/CompanyForm.vue";
import InternshipForm from "@/components/admin/UI/InternshipForm.vue";
import BannerForm from "@/components/admin/UI/BannerForm.vue";
import TestimonialForm from "@/components/admin/UI/TestimonialForm.vue";
import FAQForm from "@/components/admin/UI/FAQForm.vue";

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
    name: "Home",
    children: [
      { path: "", component: Home, meta: { title: "Inicio" } },
      {
        path: "internships",
        component: Internships,
        meta: { title: "Pasantías", requiresAuth: true },
      },
      {
        path: "internships/:id",
        component: InternshipDetail,
        meta: { title: "Detalle de Pasantía", requiresAuth: true },
      },
      {
        path: "companies",
        component: Companies,
        meta: { title: "Empresas", requiresAuth: true },
      },
      {
        path: "companies/:id",
        component: CompanyDetail,
        meta: { title: "Detalle de empresas", requiresAuth: true },
      },
      {
        path: "testimonials",
        component: Testimonials,
        meta: { title: "Testimonios", requiresAuth: true },
      },
      {
        path: "faq",
        component: FAQ,
        meta: { title: "Preguntas Frecuentes", requiresAuth: true },
      },
      {
        path: "curriculum",
        component: Curriculum,
        meta: { title: "Currículum", requiresAuth: true },
      },
      {
        path: "profile",
        component: Profile,
        meta: { title: "Perfil", requiresAuth: true },
      },
      {
        path: "test",
        component: Test,
        meta: { title: "Prueba", requiresAuth: true },
      },
    ],
  },

  {
    path: "/admin",
    component: Admin,
    meta: {
      title: "Administración",
      requiresAuth: true,
      allowedRoles: ["admin"],
    },
    children: [
      { path: "", component: Dashboard, meta: { title: "Dashboard" } },
      { path: "dashboard", component: Dashboard, meta: { title: "Dashboard" } },
      {
        path: "company",
        component: CompanyForm,
        meta: { title: "Gestionar Empresas" },
      },
      {
        path: "internship",
        component: InternshipForm,
        meta: { title: "Gestionar Pasantías" },
      },
      {
        path: "banner",
        component: BannerForm,
        meta: { title: "Gestionar Banners" },
      },
      {
        path: "testimonial",
        component: TestimonialForm,
        meta: { title: "Gestionar Testimonios" },
      },
      {
        path: "faq",
        component: FAQForm,
        meta: { title: "Gestionar Preguntas Frecuentes" },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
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
