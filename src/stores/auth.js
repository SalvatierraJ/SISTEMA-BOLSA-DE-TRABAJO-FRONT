import { defineStore } from "pinia";
import api from "@/services/api";
import router from "@/router"; 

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
                console.log("Iniciando proceso de login...");
                const loginRes = await api.post("/login", {
                    Usuario: usuario,
                    Clave: clave,
                });

                console.log("Respuesta de login recibida:", loginRes.data);

                if (loginRes.data.token) {
                    console.log("Token recibido, guardando...");
                    this.token = loginRes.data.token;
                    localStorage.setItem("token", loginRes.data.token);
                    
                    // Configurar el token en el header de axios
                    api.defaults.headers.common['Authorization'] = `Bearer ${loginRes.data.token}`;
                    console.log("Token configurado en headers de axios");
                    
                    // Obtener información del usuario
                    console.log("Obteniendo información del usuario...");
                    const userRes = await api.get("/user");
                    console.log("Información del usuario recibida:", userRes.data);
                    
                    this.user = userRes.data.user;
                    localStorage.setItem("Rol", userRes.data.user.rol.Nombre);

                    // Redirigir según el rol
                    if (userRes.data.user.rol.Nombre === "Administrador") {
                        console.log("Redirigiendo a /admin");
                        router.push("/admin");
                    } else if (userRes.data.user.rol.Nombre === "Estudiante") {
                        console.log("Redirigiendo a /");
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
            try {
                if (this.token) {
                    console.log("Iniciando logout...");
                    await api.post("/logout");
                    console.log("Logout exitoso en el backend");
                }
            } catch (e) {
                console.warn("No se pudo invalidar el token en el backend:", e);
            } finally {
                console.log("Limpiando estado local...");
                this.token = null;
                this.user = null;
                this.error = null;
                delete api.defaults.headers.common['Authorization'];
                localStorage.removeItem("token");
                localStorage.removeItem("Rol");
                router.push("/");
            }
        },

        async fetchUser() {
            if (!this.token) {
                console.log("No hay token, no se puede obtener información del usuario");
                return null;
            }
            
            try {
                console.log("Obteniendo información del usuario...");
                const res = await api.get("/user");
                console.log("Información del usuario recibida:", res.data);
                this.user = res.data.user;
                localStorage.setItem("Rol", res.data.user.rol.Nombre);
                return this.user;
            } catch (err) {
                console.error("Error al obtener información del usuario:", err);
                this.logout();
                return null;
            }
        },

        async checkAuth() {
            if (!this.token) {
                console.log("No hay token, usuario no autenticado");
                return false;
            }
            
            try {
                console.log("Verificando autenticación...");
                await this.fetchUser();
                console.log("Autenticación verificada correctamente");
                return true;
            } catch (err) {
                console.error("Error al verificar autenticación:", err);
                this.logout();
                return false;
            }
        },

        initializeAuth() {
            console.log("Inicializando autenticación...");
            const token = localStorage.getItem("token");
            if (token) {
                console.log("Token encontrado en localStorage");
                this.token = token;
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                this.fetchUser();
            } else {
                console.log("No hay token en localStorage");
            }
        }
    },
});