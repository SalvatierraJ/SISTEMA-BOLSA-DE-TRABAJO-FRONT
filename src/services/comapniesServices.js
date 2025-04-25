import api from './api';
export default {
    getAll() {
        return api.get('/companies');
    },
    create(data) {
        return api.post('/company-create', data);
    },
    edit(id, data) {
        return api.post(`/company-update/${id}`, data);
    },
    deletImageComapny(id){
        return api.delete(`/company/${id}/imagenes`)
    },
    deleteCompany(id){
        return api.delete(`/company/${id}`)
    },
    getSector(){
        return api.get('/sector/all')
    },
    updateCredenciales(id, data) {
        return api.post(`/company/${id}/credentials`, data);
    },
    deletePhone(id, phoneId) {
        return api.delete(`/company/${id}/telefonos/${phoneId}`);
    },
    toggleCompanyStatus(id) {
        return api.post(`/company/${id}/status`);
    }
};
