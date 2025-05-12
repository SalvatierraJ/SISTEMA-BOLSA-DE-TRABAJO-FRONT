import api from "@/services/api";

export default {
  postularse(postulacion) {
    return api.post("/postular", postulacion);
  },
  getPostulaciones() {
    return api.get(`/postulaciones`);
  },
  obtenerCurriculums() {
    return api.get(`/curriculum`);
  },
};


