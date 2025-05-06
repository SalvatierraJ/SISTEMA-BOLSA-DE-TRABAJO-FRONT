// src/stores/carreraStore.js
import { defineStore } from 'pinia';
import carreraService from '@/services/carreraServices.js';

export const useCarreraStore = defineStore('carrera', {
    state: () => ({
        carreras: [],
        loading: false,
        error: null
    }),

    actions: {
        async fetchCarreras() {
            this.loading = true;
            try {
                const response = await carreraService.getAll();
                this.carreras = response.data.carreras;
            } catch (error) {
                this.error = error;
                console.error('Error al cargar carreras:', error);
            } finally {
                this.loading = false;
            }
        },

        async addCarrera(data) {
            try {
                const response = await carreraService.create(data);
                this.carreras.push(response.data);
                return response.data;
            } catch (error) {
                throw error;
            }
        },

        async updateCarrera(id, data) {
            try {
                const response = await carreraService.update(id, data);
                const index = this.carreras.findIndex(carrera => carrera.Id_Carrera === id);
                if (index !== -1) {
                    this.carreras[index] = response.data;
                }
                return response.data;
            } catch (error) {
                throw error;
            }
        },

        async deleteCarrera(id) {
            try {
                await carreraService.delete(id);
                this.carreras = this.carreras.filter(carrera => carrera.Id_Carrera !== id);
            } catch (error) {
                throw error;
            }
        },

        async findCarreraById(id) {
            try {
                const response = await carreraService.findBy(id);
                return response.data;
            } catch (error) {
                throw error;
            }
        }
    }
});
