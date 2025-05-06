import api from './api';

export default {
    getAll() {
        return api.get('/carreras');
    },
    create(data) {
        return api.post('/carrera-create', data);
    },
    update(id, data) {
        return api.put(`/carrera/${id}/edit`, data);
    },
    delete(id) {
        return api.delete(`/eliminar/${id}/carrera`);
    },
    findBy(id){
        return api.get(`/buscarCarrera/${id}`)
    }
}; 