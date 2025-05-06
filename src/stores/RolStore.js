import { defineStore } from "pinia";
import roleServices from "@/services/roleServices";

export const useRoleStore = defineStore("role", {
  state: () => ({
    Roles: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchRoles() {
      this.loading = true;
      this.error = null;
      try {
        const response = await roleServices.getAll();
        this.Roles = response.data.roles;
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },

    async createRole(data) {
      try {
        const response = await roleServices.createRole(data);
        this.Roles.push(response.data);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    async deleteRole(id) {
      try {
        await roleServices.deleteRole(id);
        this.Roles = this.Roles.filter(role => role.Id_Rol !== id);
      } catch (error) {
        this.error = error;
      }
    },

    async updateRole(id, data) {
      try {
        const response = await roleServices.updateRole(id, data);
        const index = this.Roles.findIndex(role => role.Id_Rol === id);
        if (index !== -1) {
          this.Roles[index] = response.data;
        }
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  },
});
