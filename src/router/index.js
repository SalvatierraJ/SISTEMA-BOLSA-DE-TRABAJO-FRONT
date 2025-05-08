import { createRouter, createWebHistory } from "vue-router";
//Layouts
import MainLayout from "@/layouts/MainLayout.vue";
//Admin Layout
import AppLayout from "@/layouts/admin/AppLayout.vue";

//User Pages
import Home from "@/pages/user/Home.vue";
import Internships from "@/pages/user/Internships.vue";
import JobsDetail from "../components/user/UI/JobsDetail.vue";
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
import Jobs from "../pages/user/Jobs.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    meta: { 
      title: "Inicio", 
      layout: "public",
      isPublic: true
    },
    children: [
      { 
        path: "/", 
        component: Home, 
        meta: { 
          title: "Inicio",
          isPublic: true
        } 
      },
      {
        path: "internships",
        component: Internships,
        meta: { 
          title: "Pasantías",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      {
        path: "internships/:id",
        component: JobsDetail,
        meta: { 
          title: "Detalle de Pasantía",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      {
        path: "jobs",
        component: Jobs,
        meta: { 
          title: "Trabajos",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      {
        path: "jobs/:id",
        component: JobsDetail,
        meta: { 
          title: "Detalle de Trabajos",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      { 
        path: "companies", 
        component: Companies, 
        meta: { 
          title: "Empresas",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        } 
      },
      {
        path: "companies/:id",
        component: CompanyDetail,
        meta: { 
          title: "Detalle de empresas",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      {
        path: "testimonials",
        component: Testimonials,
        meta: { 
          title: "Testimonios",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      { 
        path: "faq", 
        component: FAQ, 
        meta: { 
          title: "Preguntas Frecuentes",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        } 
      },
      {
        path: "curriculum",
        component: Curriculum,
        meta: { 
          title: "Currículum",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        },
      },
      { 
        path: "profile", 
        component: Profile, 
        meta: { 
          title: "Perfil",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        } 
      },
      { 
        path: "test", 
        component: Test, 
        meta: { 
          title: "Prueba",
          requiresAuth: true,
          allowedRoles: ["Estudiante", "Administrador"]
        } 
      },
    ],
  },

  {
    path: "/admin",
    component: AppLayout,
    meta: { 
      title: "Administrador",
      layout: "admin",
      requiresAuth: true,
      allowedRoles: ["Administrador"]
    },
    children: [
      { 
        path: "/admin", 
        component: Dashboard, 
        meta: { 
          title: "Dashboard",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        } 
      },
      {
        path: "/configuracion-landing",
        name: "Configuracion Landing",
        component: () => import("@/pages/admin/ConfigLandingPage.vue"),
        meta: { 
          title: "Configuracion Landing",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        },
      },
      {
        path:"/carreras-Utepsa",
        name:"Carreras Utepsa",
        component: () => import("@/pages/admin/carrera.vue"),
        meta:{
          title:"Carreras Utepsa",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        }
      },
      {
        path:"/Testimonios-Utepsa",
        name:"Testimonios Utepsa",
        component: () => import("@/pages/admin/testimonios.vue"),
        meta:{
          title:"Testimonios Utepsa",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        }
      },
      {
        path:"/Cuentas-Administrativas",
        name:"Control de Cuentas Administrativas",
        component: () => import("@/pages/admin/roles.vue"),
        meta:{
          title:"Control de Cuentas Administrativas",
          requiresAuth:true,
          allowedRoles:["Administrador"]
        }
      },
      {
        path: "/empresas",
        name: "Empresas",
        component: CompaniesAdmin,
        meta: { 
          title: "Empresas",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        },
      },
      {
        path: "/sectores",
        name: "Sectores",
        component: () => import("@/pages/admin/sectors.vue"),
        meta: { 
          title: "Sectores",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        },
      },
      {
        path: "/trabajos",
        name: "Trabajos",
        component: JobsAdmin,
        meta: { 
          title: "Trabajos",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        },
      },
      {
        path: "/usuarios",
        name: "Usuarios",
        component: UsersAdmin,
        meta: { 
          title: "Usuarios",
          requiresAuth: true,
          allowedRoles: ["Administrador"]
        },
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
  const isPublic = to.matched.some((record) => record.meta.isPublic);
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("Rol");

  if (isPublic) {
    return next();
  }

  if (requiresAuth && !token) {
    return next("/");
  }

  const allowedRoles = to.matched.some(record => record.meta.allowedRoles);
  if (allowedRoles) {
    const routeRoles = to.meta.allowedRoles;
    if (!routeRoles.includes(userRole)) {
      if (userRole === "Administrador") {
        return next("/admin");
      } else if (userRole === "Estudiante") {
        return next("/");
      }
      return next("/");
    }
  }

  return next();
});

export default router;
