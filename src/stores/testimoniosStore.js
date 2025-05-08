import {defineStore} from 'pinia';
import testimoniosServices from '../services/testimoniosServices';

export const useTestimonioStore = defineStore('testimonio',{
    state: () => ({
        testimonio:[],
        loading: false,
        error: null 
    }),
    actions: {
        async fetchTestimonios(){
            this.loading=true;
            try{
                const response = await testimoniosServices.getAll();
                this.testimonio = response.data.testimonials;
            }catch(error){
                this.error = error;
                console.error('Error al cargar testimonios:', error);
            }finally{
                this.loading = false;
            }
        },
        async changeState(id){
            this.loading = true;
            try{
                const response = await testimoniosServices.toggleEstado(id);
                return response.data;
            }catch(error){
                this.error = error;
                throw error;
            }finally{
                this.loading = false;
            }
        },
        async analisarTestimonio(data){
            this.loading = true;
            try{
                const response = await testimoniosServices.contextAnalaiser(data);
                return response.data;
            }catch(error){
                this.error = error;
                throw error;
            }finally{
                this.loading = false;
            }
        },
        async createTestimonios(data){
            this.loading=true;
            try{
                const response = await testimoniosServices.createTestimonios(data);
                this.testimonio.push(response.data);
            }catch(error){
                this.error = error;
                console.error('Error al cargar testimonios:', error);
            }finally{
                this.loading = false;
            }
        },
    }
})