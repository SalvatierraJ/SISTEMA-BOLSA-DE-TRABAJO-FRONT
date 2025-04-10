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
    meta: { title: "Administración", requiresAuth: true },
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

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Bolsa de Trabajo Utepsa";
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const isAuthenticated = localStorage.getItem("token") !== null;
  if (requiresAuth && !isAuthenticated) {
    next("/"); // o redirige a /login si tienes una ruta de login
  } else {
    next();
  }
  next();
});

export default router;
