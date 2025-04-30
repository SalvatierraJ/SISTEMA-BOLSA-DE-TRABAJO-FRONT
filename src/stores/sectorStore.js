import { defineStore } from 'pinia';
import sectorService from '@/services/sectorServices';

export const useSectorStore = defineStore('sector', {
    state: () => ({
        sectors: [],
        loading: false,
        error: null
    }),

    actions: {
        async fetchSectors() {
            this.loading = true;
            try {
                const response = await sectorService.getAll();
                this.sectors = response.data.sectors;
            } catch (error) {
                this.error = error;
                console.error('Error al cargar sectores:', error);
            } finally {
                this.loading = false;
            }
        },

        async addSector(data) {
            try {
                const response = await sectorService.create(data);
                this.sectors.push(response.data);
                return response.data;
            } catch (error) {
                throw error;
            }
        },

        async updateSector(id, data) {
            try {
                const response = await sectorService.update(id, data);
                const index = this.sectors.findIndex(sector => sector.Id_Sector === id);
                if (index !== -1) {
                    this.sectors[index] = response.data;
                }
                return response.data;
            } catch (error) {
                throw error;
            }
        },

        async deleteSector(id) {
            try {
                await sectorService.delete(id);
                this.sectors = this.sectors.filter(sector => sector.Id_Sector !== id);
            } catch (error) {
                throw error;
            }
        }
    }
}); 