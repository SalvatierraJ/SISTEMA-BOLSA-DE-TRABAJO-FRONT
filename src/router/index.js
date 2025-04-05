import { createRouter, createWebHistory } from 'vue-router';
//User
import Home from '@/pages/user/Home.vue';
import Internships from '@/pages/user/Internships.vue';
import InternshipDetail from '@/pages/user/InternshipDetail.vue';
import Companies from '@/pages/user/Companies.vue';
import Profile from '@/pages/user/Profile.vue';
//ADM
import Admin from '@/pages/admin/Admin.vue';
import Dashboard from '@/components/admin/UI/Dashboard.vue';
import CompanyForm from '@/components/admin/UI/CompanyForm.vue';
import InternshipForm from '@/components/admin/UI/InternshipForm.vue';
import BannerForm from '@/components/admin/UI/BannerForm.vue';
import TestimonialForm from '@/components/admin/UI/TestimonialForm.vue';
import FAQForm from '@/components/admin/UI/FAQForm.vue';


// Puedes descomentar e importar los demás igual
//import Curriculum from '@/components/admin/UI/Curriculum.vue';
// import Login from '@/login/P_Login.vue';
// import FAQ from '@/pages/faq/P_FAQ.vue';
// import Resume from '@/pages/resume/P_Resume.vue';
// import Test from '@/pages/test.vue';

const routes = [
    { path: '/', component: Home, meta: { title: 'Inicio' } },
    { path: '/internships', component: Internships, meta: { title: 'Pasantías' } },
    { path: '/internships/:id', component: InternshipDetail, meta: { title: 'Detalle de Pasantía' } }, // Define la ruta para los detalles de pasantía
    { path: '/companies', component: Companies, meta: { title: 'Empresas' } },
    { path: '/profile', component: Profile, meta: { title: 'Perfil' } },
    //{ path: '/test', component: Test, meta: { title: 'Prueba' } },
    //{ path: '/login', component: Login, meta: { title: 'Iniciar Sesión' } },
    //{ path: '/profile/curriculum', component: Curriculum, meta: { title: 'curriculum' } },
    //{ path: '/profile/resume', component: Resume, meta: { title: 'Curriculum' } }, // Ruta para el currículum
    //{ path: '/faq', component: FAQ, meta: { title: 'Preguntas Frecuentes' } },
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
    document.title = to.meta.title || 'Bolsa de Trabajo Utepsa';
    next();
});

export default router;