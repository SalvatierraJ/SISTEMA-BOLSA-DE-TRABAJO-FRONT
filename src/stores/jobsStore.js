import { defineStore } from "pinia";
import jobs from "@/services/jobs";
const JobStore = defineStore("job", {
  state: () => ({
    jobs: [],
    pasantias:[],
    error: null,
    loading: false,
  }),
  actions: {
    async fetchJobs() {
      try {
        const response = await jobs.getAll();
        this.loading = true;
        this.jobs = response.data.jobs;
      } catch (error) {
        console.error("Error fetching jobs:", error);
        throw error;
      }
      this.loading = false;
    },
    async createJobs(data) {
      try {
        const response = await jobs.create(data);
        return response.data;
      } catch (error) {
        console.error("Error creating job:", error);
        throw error;
      }
    },
    async deleteJob(id) {
      try {
        const response = await jobs.deleteJob(id);
        if (response.status === 200) {
          this.jobs = this.jobs.filter((job) => job.id !== id);
          return response.data;
        }
      } catch (error) {
        console.log("Error deleting job:", error);
      }
    },
    async updateJob(id, data) {
      try {
        const response = await jobs.updatejob(id, data);
        if (response.status === 200) {
          const index = this.jobs.findIndex((job) => job.id === id);
          if (index !== -1) {
            this.jobs[index] = { ...this.jobs[index], ...data };
          }
          return response.data;
        }
      } catch (error) {
        console.log("Error updating job:", error);
      }
    },
    async getPasantias() {
      try {
        const response = await jobs.jobInterships();
        this.pasantias = response.data.job; 
      } catch (error) {
        console.error("Error al obtener pasantías:", error);
      }
    },
    async getTrabajos(){
      try{
        const response= await jobs.getJobs();
        this.jobs = response.data.job;
      }catch(error){
        console.error("Error al obtener Trabajos:",error);
      }
    },
    async getJobById(id) {
      try {
        const response = await jobs.getById(id);
        return response.data.job;
      } catch (error) {
        console.error('Error al obtener el trabajo:', error);
        return null;
      }
    }    
    
  },

});

export default JobStore;
