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
        }
    }
})