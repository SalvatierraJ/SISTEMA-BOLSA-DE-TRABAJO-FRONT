import { defineStore } from "pinia";
import companieService from "@/services/comapniesServices";

export const useEmpresaStore = defineStore("empresa", {
    state: () => ({
        empresas: [],
        loading: false,
        error: null,
        sector: [],
    }),

    actions: {
        async fetchEmpresas() {
            this.loading = true;
            try {
              const response = await companieService.getAll();
              this.empresas = response.data.companys.map(empresa => {
                return empresa;
              });
            } catch (error) {
              this.error = error;
              console.error("Error al cargar empresas:", error);
            } finally {
              this.loading = false;
            }
          },
      
        async addEmpresa(data) {
            try {
                const response = await companieService.create(data);
                this.empresas.push(response.data.company);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async updateEmpresa(Id_Empresa, data) {
            try {
                const response = await companieService.edit(Id_Empresa, data);
                const index = this.empresas.findIndex(
                    (empresa) => empresa.Id_Empresa === data.Id_Empresa
                );
                if (index !== -1) {
                    this.empresas[index] = response.data;
                }
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async deleteImageCompany(id) {
            try {
                const response = await companieService.deletImageComapny(id);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async deleteCompany(id) {
            try {
                const response = await companieService.deleteCompany(id);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async fetchSector() {
            try {
                const response = await companieService.getSector();
                this.sector = response.data.sector;
            } catch (error) {
                throw error;
            }
        },
        async updateCredenciales(id, data) {
            try {
                const response = await companieService.updateCredenciales(id, data);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async deletePhone(id, phoneId) {
            try {
                const response = await companieService.deletePhone(id, phoneId);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async toggleCompanyStatus(id) {
            try {
                const response = await companieService.toggleCompanyStatus(id);
                return response.data;
            } catch (error) {
                throw error;
            }
        },
        async getCompanyById(id) {
            try {
              const response = await companieService.getById(id);
              const company = response.data.company;
              if (typeof company.Redes_Sociales === 'string') {
                company.Redes_Sociales = JSON.parse(company.Redes_Sociales);
              } else if (!company.Redes_Sociales) {
                company.Redes_Sociales = [];
              }
              return company;
            } catch (error) {
              throw error;
            }
          }
    }
});