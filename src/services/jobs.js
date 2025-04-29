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
  updatejob(data, id) {
    return api.post(`/job/${id}`, data, { method: "put" });
  },
};
