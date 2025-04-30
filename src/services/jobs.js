import api from "./api";
export default {
  getAll() {
    return api.get("/jobs");
  },
  create(data) {
    return api.post("/job-create", data);
  },
  edit(id, data) {
    return api.post(`/job-update/${id}`, data);
  },
  deleteJob(id) {
    return api.delete(`/job/${id}`);
  },
<<<<<<< HEAD
  updatejob(id, data) {
    return api.put(`/job/${id}`, data);
  },
=======
>>>>>>> 99d178f657600d791fae5bf10a2e06e2921dcb12
};
