import { defineStore } from 'pinia';
import multimediaService from '@/services/multimediaServices';

export const useMultimediaStore = defineStore('multimedia', {
    state: () => ({
        multimediaItems: [],
        heroIcons: [],
        loading: false,
        error: null,
        multimediaItem: null,
    }),

    actions: {
        async fetchHeroIcons() {
            this.loading = true;
            this.error = null;
            try {
                const response = await multimediaService.getHeroIcons();
                if (response && response.data && response.data.multimedia) {
                    this.heroIcons = response.data.multimedia.filter(item => item.Tipo === 'heroicon');
                    this.multimediaItems = this.multimediaItems.concat(response.data.multimedia.filter(item => item.Tipo === 'heroicon'));
                } else {
                    console.warn('La respuesta de fetchHeroIcons no tiene la estructura esperada:', response);
                    this.error = 'Error al cargar iconos de héroe: estructura de respuesta inesperada';
                }
            } catch (error) {
                this.error = error;
                console.error('Error al cargar iconos de héroe:', error);
            } finally {
                this.loading = false;
            }
        },

        async fetchVideos() {
            this.loading = true;
            this.error = null;
            try {
                const response = await multimediaService.getVideos();
                if (response && response.data && response.data.multimedia) {
                    this.multimediaItems = this.multimediaItems.concat(response.data.multimedia.filter(item => item.Tipo === 'Video'));
                } else {
                    console.warn('La respuesta de fetchVideos no tiene la estructura esperada:', response);
                    this.error = 'Error al cargar videos: estructura de respuesta inesperada';
                }
            } catch (error) {
                this.error = error;
                console.error('Error al cargar videos:', error);
            } finally {
                this.loading = false;
            }
        },

        async fetchMultimediaByType(tipo) {
            this.loading = true;
            this.error = null;
            try {
                const response = await multimediaService.getMultimediaByType(tipo);
                if (response && response.data && response.data.multimedia) {
                    this.multimediaItems = this.multimediaItems.concat(response.data.multimedia.filter(item => item.Tipo === tipo));
                } else {
                    console.warn('La respuesta de fetchMultimediaByType no tiene la estructura esperada:', response);
                    this.error = 'Error al cargar multimedia por tipo: estructura de respuesta inesperada';
                }
            } catch (error) {
                this.error = error;
                console.error('Error al cargar multimedia por tipo:', error);
            } finally {
                this.loading = false;
            }
        },
        
        async addMultimedia(data) {
            try {
                const response = await multimediaService.createMultimedia(data);
                console.log('Respuesta de createMultimedia:', response.data);
                if (response.data && (response.data.multimedia || response.data)) {
                    const newItem = response.data.multimedia || response.data;
                    this.multimediaItems.push(newItem);
                    return response.data;
                } else {
                    console.error('Estructura de respuesta inesperada:', response);
                    throw new Error('Error al guardar multimedia: estructura de respuesta inesperada');
                }
            } catch (error) {
                throw error;
            }
        },

        async deleteMultimediaItem(id) {
            try {
                await multimediaService.deleteMultimedia(id);
                this.multimediaItems = this.multimediaItems.filter(item => item.Id_Multimedia !== id);
            } catch (error) {
                throw error;
            }
        },

        async updateMultimediaState(id) {
            try {
                const response = await multimediaService.changeStatus(id);
                const index = this.multimediaItems.findIndex(item => item.Id_Multimedia === id);
                if (index !== -1) {
                    this.multimediaItems[index].Estado = response.data.nuevo_estado;
                }
                return response.data;
            } catch (error) {
                throw error;
            }
        },

        async updateMultimedia(id, data) {
            try {
                const response = await multimediaService.updateMultimedia(id, data);
                console.log('Respuesta de updateMultimedia:', response.data);
                if (response.data && response.data.multimedia) {
                    const updatedItem = response.data.multimedia;
                    const index = this.multimediaItems.findIndex(item => item.Id_Multimedia === updatedItem.Id_Multimedia);
                    if (index !== -1) {
                        this.multimediaItems[index] = updatedItem;
                    }
                    return response.data;
                } else {
                    console.error('Estructura de respuesta inesperada en updateMultimedia:', response);
                    throw new Error('Error al actualizar multimedia: estructura de respuesta inesperada');
                }
            } catch (error) {
                throw error;
            }
        },
    },
});