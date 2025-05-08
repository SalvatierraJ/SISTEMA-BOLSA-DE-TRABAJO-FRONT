import api from "./api";

export default{
    getAll(){
        return api.get('/testimonials')
    },
    toggleEstado(id){
        return api.post(`/testimonial/${id}/state`);
    },
    contextAnalaiser(data){
        return api.post('/moderar-testimonio',data);
    },
    createTestimonios(data){
        return api.post('/testimonial-create',data);
    }
}