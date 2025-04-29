import { defineStore } from "pinia";
import api from "@/services/api";
import router from "@/router"; 

export const useAuthStore = defineStore("auth", {
    state: () => ({
        token: localStorage.getItem("token") || null,
        user: null,
    }),

    actions: {
        async login(usuario, clave) {
            try {
                const loginRes = await api.post("/login", {
                    Usuario: usuario,
                    Clave: clave,
                });

        if (loginRes.data.token) {
          this.token = loginRes.data.token;
          localStorage.setItem("token", loginRes.data.token);
          const userRes = await api.get("/user", {
            headers: {
              Authorization: `Bearer ${loginRes.data.token}`,
            },
          });

          this.user = userRes.data;
          localStorage.setItem("Rol", userRes.data.rol.Nombre);

                    return loginRes.data;
                }
                throw new Error("No token received");
            } catch (err) {
                console.error("Login error details:", err.response?.data);
                throw err.response?.data?.message || "Error de autenticación";
            }
        },

        async logout() {
            try {
                await api.post("/logout");
            } catch (e) {
                console.warn("No se pudo invalidar el token en el backend");
            } finally {
                this.token = null;
                this.user = null;
                localStorage.removeItem("token");
                localStorage.removeItem("Rol");
                router.push("/");
            }
        },

        async fetchUser() {
            if (!this.token) return;
            try {
                const res = await api.get("/user", {
                    headers: {
                        Authorization: `Bearer ${this.token}`,
                    },
                });
                this.user = res.data;
                return this.user;
            } catch (err) {
                this.logout();
            }
        },
    },
});