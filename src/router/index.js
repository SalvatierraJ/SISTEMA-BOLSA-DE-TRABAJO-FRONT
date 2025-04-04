import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/home/P_Home.vue';
import Internships from '../pages/internships/P_Internships.vue';
import Companies from '../pages/companies/P_Companies.vue';
import Login from '../login/P_Login.vue';
import FAQ from '../pages/faq/P_FAQ.vue';
//import Profile from '../pages/profile/P_Profile.vue';
//import Resume from '../pages/resume/P_Resume.vue'; // Importar el componente para el currículum
import Test from '../pages/test.vue';
import Admin from '../pages/admin/P_Admin.vue'; // Importar el componente P_Admin
import Dashboard from '../pages/admin/C_Dashboard.vue'; // Importar el componente C_Dashboard
import CompanyForm from '../pages/admin/C_CompanyForm.vue'; // Importar el componente C_CompanyForm
import InternshipForm from '../pages/admin/C_InternshipForm.vue'; // Importar el componente C_InternshipForm
import BannerForm from '../pages/admin/C_BannerForm.vue'; // Importar el componente C_BannerForm
import TestimonialForm from '../pages/admin/C_TestimonialForm.vue'; // Importar el componente C_TestimonialForm
import FAQForm from '../pages/admin/C_FAQForm.vue'; // Importar el componente C_FAQForm
import InternshipDetail from '../pages/internships/C_InternshipDetail.vue'; // Importar el componente de detalles de pasantía
import Curriculum from '../pages/profile/C_Curriculum.vue';
const routes = [
    { path: '/', component: Home, meta: { title: 'Inicio' } },
    { path: '/internships', component: Internships, meta: { title: 'Pasantías' } },
    { path: '/internships/:id', component: InternshipDetail, meta: { title: 'Detalle de Pasantía' } }, // Define la ruta para los detalles de pasantía
    { path: '/companies', component: Companies, meta: { title: 'Empresas' } },
    { path: '/login', component: Login, meta: { title: 'Iniciar Sesión' } },
    { path: '/faq', component: FAQ, meta: { title: 'Preguntas Frecuentes' } },
    { path: '/profile/curriculum', component: Curriculum, meta: { title: 'curriculum' } },
    //{ path: '/profile', component: Profile, meta: { title: 'Perfil' } },
    //{ path: '/profile/resume', component: Resume, meta: { title: 'Curriculum' } }, // Ruta para el currículum
    { path: '/test', component: Test, meta: { title: 'Prueba' } },
    {
        path: '/admin',
        component: Admin,
        meta: { title: 'Administración' },
        children: [
            { path: '', component: Dashboard, meta: { title: 'Dashboard' } }, // Ruta predeterminada para el dashboard
            { path: 'dashboard', component: Dashboard, meta: { title: 'Dashboard' } }, // Ruta explícita para el dashboard
            { path: 'company', component: CompanyForm, meta: { title: 'Gestionar Empresas' } },
            { path: 'internship', component: InternshipForm, meta: { title: 'Gestionar Pasantías' } },
            { path: 'banner', component: BannerForm, meta: { title: 'Gestionar Banners' } },
            { path: 'testimonial', component: TestimonialForm, meta: { title: 'Gestionar Testimonios' } },
            { path: 'faq', component: FAQForm, meta: { title: 'Gestionar Preguntas Frecuentes' } },
        ]
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    document.title = to.meta.title || 'Pasantías Utepsa';
    next();
});

export default router;