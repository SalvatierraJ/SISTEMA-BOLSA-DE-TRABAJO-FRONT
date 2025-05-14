import { defineStore } from "pinia";
import postulacionesServices from "@/services/postulacionesServices";
import multimediaService from "@/services/multimediaServices";

export const usePostulacionesStore = defineStore("postulaciones", {
  state: () => ({
    postulaciones: [],
    curriculum: [],
    loading: false,
    error: null,
  }),

  actions: {
    async postular(postulacion) {
      this.loading = true;
      this.error = null;
      try {
        const response = await postulacionesServices.postularse(postulacion);
        this.postulaciones.push(response.data);
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },
    async obtenerPostulaciones() {
      this.loading = true;
      this.error = null;
      try {
        const response = await postulacionesServices.getPostulaciones();
        this.postulaciones = response.data.postulaciones;
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },
    async getCurriculum() {
      this.loading = true;
      this.error = null;
      try {
        const response = await postulacionesServices.obtenerCurriculums();
        this.curriculum = response.data;
        return response.data;
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },
    async eliminarCurriculum(id) {
      this.loading = true;
      this.error = null;
      try {
        await multimediaService.deleteMultimedia(id);
        this.curriculum = this.curriculum.filter(curriculum => curriculum.Id_Curriculum !== id);
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    } 
  },
});
