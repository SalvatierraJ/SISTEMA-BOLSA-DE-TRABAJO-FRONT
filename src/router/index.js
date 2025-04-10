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
        path:"/Empresas",
        name:"Empresas",
        component:()=> import("@/pages/admin/companies.vue")
      },
      {
        path: "/Trabajos",
        name: "Trabajos",
        component: () => import("@/pages/admin/Jobs.vue")
      },
      {
        path: '/Usuarios',
        name: 'Usuarios',
        component: () => import('@/pages/admin/users.vue'),
      }
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Bolsa de Trabajo Utepsa";
  next();
});

export default router;
