import { createRouter, createWebHistory } from "vue-router";
//Layouts
import MainLayout from "@/layouts/MainLayout.vue";
//Admin Layout
import AppLayout from "@/layouts/admin/AppLayout.vue";

//User Pages
import Home from "@/pages/user/Home.vue";
import Internships from "@/pages/user/Internships.vue";
import InternshipDetail from "@/pages/user/InternshipDetail.vue";
import Companies from "@/pages/user/Companies.vue";
import CompanyDetail from "@/components/user/UI/CompanyDetail.vue";
import FAQ from "@/components/user/UI/FAQ.vue";
import Curriculum from "@/pages/user/Curriculum.vue";
import Testimonials from "@/components/user/UI/TestimonialsPage.vue";
import Profile from "@/pages/user/Profile.vue";
import Test from "@/pages/test.vue";

//Admin Pages
import Dashboard from "@/pages/admin/Admin.vue";
import CompaniesAdmin from "@/pages/admin/companies.vue";
import JobsAdmin from "@/pages/admin/Jobs.vue";
import UsersAdmin from "@/pages/admin/users.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    meta: { title: "Inicio", layout:"public" },
    children: [
      { path: "/", component: Home, meta: { title: "Inicio" } },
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
    meta: {
      title: "Administración",
      requiresAuth: true,
      allowedRoles: ["admin"],
      layout:"admin" 
    }, 
    children: [
      {
        path: "/admin",
        name: "dashboard",
        component: Dashboard,
        meta: { title: "Dashboard" },
      },
      {
        path: "/empresas",
        name: "Empresas",
        component: CompaniesAdmin,
        meta: { title: "Empresas" },
      },
      {
        path: "/trabajos",
        name: "Trabajos",
        component: JobsAdmin,
        meta: { title: "Trabajos" },
      },
      {
        path: "/usuarios",
        name: "Usuarios",
        component: UsersAdmin,
        meta: { title: "Usuarios" },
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
  const userRole = localStorage.getItem("rol");


  if (requiresAuth && !isAuthenticated) {
    return next("/");
  }

  const allowedRoles = to.meta.allowedRoles;
  if (allowedRoles && allowedRoles.length > 0) {
    if (!userRole || !allowedRoles.includes(userRole)) {
      return next("/"); 
    }
  }

  return next();
});

export default router;
