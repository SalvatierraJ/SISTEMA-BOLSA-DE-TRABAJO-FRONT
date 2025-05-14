import { defineStore } from "pinia";
import jobs from '@/services/jobs.js';

const mockInternships = [
  {
    Id: 1,
    Titulo: "Desarrollador Frontend",
    Descripcion: "Únete a nuestro equipo como desarrollador frontend junior. Trabajarás con tecnologías modernas como Vue.js, TypeScript y PrimeVue. Ideal para estudiantes que quieran aprender y crecer profesionalmente.",
    FechaPublicacion: "2024-03-15",
    Empresa: {
      Id: 1,
      Nombre: "Tech Solutions Inc.",
      Logo: "https://picsum.photos/200/200?random=1"
    },
    Requisitos: "Conocimientos básicos de HTML, CSS y JavaScript. Interés en aprender Vue.js.",
    Duracion: "6 meses",
    Modalidad: "Remoto",
    Salario: "Beca de $500 mensuales"
  },
  {
    Id: 2,
    Titulo: "Analista de Datos",
    Descripcion: "Buscamos estudiantes apasionados por el análisis de datos. Aprenderás a trabajar con herramientas como Python, SQL y Power BI. Excelente oportunidad para desarrollar habilidades en el campo del análisis de datos.",
    FechaPublicacion: "2024-03-10",
    Empresa: {
      Id: 2,
      Nombre: "Data Analytics Pro",
      Logo: "https://picsum.photos/200/200?random=2"
    },
    Requisitos: "Conocimientos básicos de estadística y Excel. Interés en programación.",
    Duracion: "4 meses",
    Modalidad: "Híbrido",
    Salario: "Beca de $600 mensuales"
  },
  {
    Id: 3,
    Titulo: "Diseñador UX/UI",
    Descripcion: "Oportunidad para estudiantes creativos interesados en el diseño de interfaces. Trabajarás en proyectos reales, creando experiencias de usuario memorables y atractivas.",
    FechaPublicacion: "2024-03-05",
    Empresa: {
      Id: 3,
      Nombre: "Creative Design Studio",
      Logo: "https://picsum.photos/200/200?random=3"
    },
    Requisitos: "Conocimientos básicos de diseño y herramientas como Figma o Adobe XD.",
    Duracion: "5 meses",
    Modalidad: "Presencial",
    Salario: "Beca de $550 mensuales"
  },
  {
    Id: 4,
    Titulo: "Desarrollador Backend",
    Descripcion: "Únete a nuestro equipo de desarrollo backend. Aprenderás a construir APIs robustas y escalables usando Node.js y bases de datos SQL.",
    FechaPublicacion: "2024-03-01",
    Empresa: {
      Id: 4,
      Nombre: "Backend Masters",
      Logo: "https://picsum.photos/200/200?random=4"
    },
    Requisitos: "Conocimientos básicos de programación y bases de datos.",
    Duracion: "6 meses",
    Modalidad: "Remoto",
    Salario: "Beca de $650 mensuales"
  },
  {
    Id: 5,
    Titulo: "Marketing Digital",
    Descripcion: "Oportunidad para estudiantes interesados en el marketing digital. Aprenderás sobre SEO, redes sociales, email marketing y análisis de datos.",
    FechaPublicacion: "2024-02-28",
    Empresa: {
      Id: 5,
      Nombre: "Digital Marketing Agency",
      Logo: "https://picsum.photos/200/200?random=5"
    },
    Requisitos: "Creatividad y habilidades de comunicación. Interés en marketing digital.",
    Duracion: "4 meses",
    Modalidad: "Híbrido",
    Salario: "Beca de $500 mensuales"
  }
];

export const useInternshipStore = defineStore("internship", {
  state: () => ({
    internships: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchInternships() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await jobs.getLastJobs();
        this.internships = response.data.jobs;
        return response.data;
      } catch (error) {
        console.warn("Usando datos de ejemplo debido a error en la API:", error);
        this.internships = mockInternships;
        return mockInternships;
      } finally {
        this.loading = false;
      }
    },

    async fetchInternshipById(id) {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await api.get(`/pasantias/${id}`);
        return response.data;
      } catch (error) {
        console.warn("Usando datos de ejemplo debido a error en la API:", error);
        return mockInternships.find(internship => internship.Id === id);
      } finally {
        this.loading = false;
      }
    },
  },

  getters: {
    getInternshipById: (state) => (id) => {
      return state.internships.find(internship => internship.Id === id);
    },
  },
}); 