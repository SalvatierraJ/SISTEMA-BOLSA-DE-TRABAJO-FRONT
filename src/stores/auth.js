import { defineStore } from "pinia";
import api from "@/services/api";
import router from "@/router"; 
import { useAuth0 } from '@auth0/auth0-vue';


export const useAuthStore = defineStore("auth", {
    state: () => ({
        token: localStorage.getItem("token") || null,
        user: null,
        loading: false,
        error: null
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
        userRole: (state) => state.user?.rol?.Nombre || null
    },

    actions: {
        async login(usuario, clave) {
            this.loading = true;
            this.error = null;
            
            try {
                
                const loginRes = await api.post("/login", {
                    Usuario: usuario,
                    Clave: clave,
                });

                

                if (loginRes.data.token) {
                    
                    this.token = loginRes.data.token;
                    localStorage.setItem("token", loginRes.data.token);
                    
                   
                    api.defaults.headers.common['Authorization'] = `Bearer ${loginRes.data.token}`;
                    
                    
                    const userRes = await api.get("/user");
                    
                    this.user = userRes.data.user;
                    localStorage.setItem("Rol", userRes.data.user.rol.Nombre);

                    if (userRes.data.user.rol.Nombre === "Administrador") {
                        
                        router.push("/admin");
                    } else if (userRes.data.user.rol.Nombre === "Estudiante") {
                        
                        router.push("/");
                    }

                    return loginRes.data;
                }
                throw new Error("No se recibió token");
            } catch (err) {
                console.error("Error en login:", err);
                this.error = err.response?.data?.message || "Error de autenticación";
                this.token = null;
                this.user = null;
                localStorage.removeItem("token");
                localStorage.removeItem("Rol");
                throw this.error;
            } finally {
                this.loading = false;
            }
        },

        async logout() {
            const { logout: logoutAuth0, isAuthenticated } = useAuth0();
          
            try {
             
              if (this.token) {
                await api.post("/logout");
              }
            } catch (e) {
              console.warn("No se pudo invalidar el token en el backend:", e);
            } finally {
    
              this.token = null;
              this.user = null;
              this.error = null;
              delete api.defaults.headers.common['Authorization'];
              localStorage.removeItem("token");
              localStorage.removeItem("Rol");
          
              if (isAuthenticated.value) {
                logoutAuth0({
                  logoutParams: {
                    returnTo: window.location.origin, 
                  },
                });
              } else {
                router.push("/");
              }
            }
          },
          

        async fetchUser() {
            if (!this.token) {
                return null;
            }
            
            try {
                
                const res = await api.get("/user");
                
                this.user = res.data.user;
                localStorage.setItem("Rol", res.data.user.rol.Nombre);
                return this.user;
            } catch (err) {
                
                this.logout();
                return null;
            }
        },

        async checkAuth() {
            if (!this.token) {
                
                return false;
            }
            
            try {
                
                await this.fetchUser();
               
                return true;
            } catch (err) {

                this.logout();
                return false;
            }
        },

        initializeAuth() {
            const token = localStorage.getItem("token");
            if (token) {
                this.token = token;
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                this.fetchUser();
            } else {
                console.log("No hay token en localStorage");
            }
        },
        async loginToBackend(auth0Token) {
            this.loading = true;
            this.error = null;
      
            try {
              const res = await api.post("/auth/social-login", { token: auth0Token });
      
              this.token = res.data.token;
              this.user = res.data.user;
      
              localStorage.setItem("token", this.token);
              localStorage.setItem("Rol", this.user.rol);
              api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;
      
              if (this.user.rol === "Administrador") {
                router.push("/admin");
              } else {
                router.push("/");
              }
            } catch (err) {
              console.error("Error al autenticar con backend:", err);
              this.token = null;
              this.user = null;
              localStorage.removeItem("token");
              localStorage.removeItem("Rol");
              this.error = err.response?.data?.message || "Error al autenticar";
              throw this.error;
            } finally {
              this.loading = false;
            }
          }
      
    },
    
});