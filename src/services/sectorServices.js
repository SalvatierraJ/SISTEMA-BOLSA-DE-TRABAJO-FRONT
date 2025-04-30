import api from './api';

export default {
    getAll() {
        return api.get('/sectors');
    },
    create(data) {
        return api.post('/sector-create', data);
    },
    update(id, data) {
        return api.put(`/sector/${id}`, data);
    },
    delete(id) {
        return api.delete(`/sector/${id}`);
    }
}; 