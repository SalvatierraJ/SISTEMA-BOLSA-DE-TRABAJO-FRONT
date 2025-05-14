import api from './api';

export default {
    getAll(){
        return api.get('/roles');
    },
    getRolWith(id){
        return api.get(`/roles/${id}`);
    },
    createRole(data){
        return api.post('/roles',data);
    },
    updateRole(id,data){
        return api.post(`/roles/${id}`,data);
    },
    deleteRole(id){
        return api.delete(`/roles/${id}`);
    }
}