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
  updatejob(id, data) {
    return api.put(`/job/${id}`, data, {
      method: "put",
      "Content-Type": "multipart/form-data",
    });
  },
  jobInterships() {
    return api.get(`/jobs/${0}/type`);
  },
  getJobs() {
    return api.get(`/jobs/${1}/type`);
  },
  getById(id) {
    return api.get(`/job/${id}`);
  },
  getLastJobs(){
    return api.get("/lastJobs");
  }
};
