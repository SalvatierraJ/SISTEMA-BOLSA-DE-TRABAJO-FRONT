import { defineStore } from "pinia";
import api from "@/services/api";
import router from "@/router"; // Changed to direct import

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

                    // Get user data and store role
                    const userRes = await api.get("/user", {
                        headers: {
                            Authorization: `Bearer ${loginRes.data.token}`,
                        },
                    });

                    this.user = userRes.data;
                    // Store the role in localStorage
                    localStorage.setItem("Rol", userRes.data.Rol);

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