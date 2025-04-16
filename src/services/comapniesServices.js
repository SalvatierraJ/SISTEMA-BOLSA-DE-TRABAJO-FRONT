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
    }    
};
