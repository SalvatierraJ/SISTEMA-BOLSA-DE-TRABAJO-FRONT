import api from './api';

export default {
    getHeroIcons() { 
        return api.get('/multimedia-tipo/heroicon');
    },
    getVideos() { 
        return api.get('/multimedia-tipo/Video');
    },
    deleteMultimedia(id) { 
        return api.delete(`/multimedia/${id}`);
    },
    updateMultimedia(id, data) { 
        return api.patch(`/multimedia/${id}`, data);
    },
    changeStatus(id) { 
        return api.patch(`/multimedia/${id}/estado`);
    },
    deleteVideo(id) { 
        return api.delete(`/multimedia/${id}`);
    },
    createMultimedia(data) { 
        return api.post('/multimedia-create', data);
    },
};