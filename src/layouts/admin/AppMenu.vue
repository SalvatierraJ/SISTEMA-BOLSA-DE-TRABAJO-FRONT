<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import AppMenuItem from "./AppMenuItem.vue";
import { useToast } from "primevue/usetoast";
import { useAuth0 } from "@auth0/auth0-vue";

const { logout } = useAuth0();


const router = useRoute();
const auth = useAuthStore();
const logoutDialog = ref(false);
const toast = useToast();
function showLogoutDialog() {
  logoutDialog.value = true;
}

async function confirmLogout() {
  try {
    await logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  } catch (error) {
    console.error("Error al cerrar sesión:", error);
    toast.add({
      severity: "error",
      summary: "Error al cerrar sesión",
      detail: "Ocurrió un problema al cerrar sesión. Intenta de nuevo.",
      life: 4000,
    });
  } finally {
    logoutDialog.value = false;
  }
}

const model = ref([
  {
    label: "Home",
    items: [
      { label: "Dashboard", icon: "pi pi-fw pi-home", to: "/admin" },
      {
        label: "Configuracion Landing",
        icon: "pi pi-fw pi-cog",
        to: "/configuracion-landing",
      },
      {
        label: "carreras",
        icon: "pi pi-fw pi-cog",
        to: "/carreras-Utepsa"
      },
      {
        label: "Control de Cuentas Administrativas",
        icon: "pi pi-fw pi-cog",
        to: "/Cuentas-Administrativas"
      },
      {
        label: "Testimonios",
        icon : "pi pi-fw pi-cog",
        to:"/Testimonios-Utepsa"
      }
    ],
  },
  {
    label: "Empresa",
    icon: "pi pi-fw pi-briefcase",
    items: [
      { label: "Lista General", icon: "pi pi-fw pi-megaphone", to: "/Empresas" },
      { label: "Sectores", icon: "pi pi-fw pi-minus", to: "/sectores" },
    ],
  },

  {
    label: "Trabajos",
    icon: "pi pi-fw pi-briefcase",
    items: [
      { label: "Lista General", icon: "pi pi-fw pi-list", to: "/Trabajos" },
    ],
  },
  {
    label: "Usuario",
    icon: "pi pi-fw pi-user",
    items: [
      { label: "Estudiantes", icon: "pi pi-fw pi-list", to: "/Usuarios" },
      {
        label: "LogOut",
        icon: "pi pi-fw pi-sign-out",
        command: () => showLogoutDialog(),
      },
    ],
  },
]);
</script>

<template>
  <ul class="layout-menu">
    <template v-for="(item, i) in model" :key="item">
      <app-menu-item
        v-if="!item.separator"
        :item="item"
        :index="i"
      ></app-menu-item>
      <li v-if="item.separator" class="menu-separator"></li>
    </template>
  </ul>
  <Dialog
    v-model:visible="logoutDialog"
    header="Cerrar sesión"
    :modal="true"
    :style="{ width: '400px' }"
  >
    <div class="flex items-center gap-3">
      <i class="pi pi-exclamation-triangle text-2xl text-orange-500" />
      <span>¿Estás seguro de que deseas cerrar sesión?</span>
    </div>
    <template #footer>
      <Button
        label="Cancelar"
        icon="pi pi-times"
        text
        @click="logoutDialog = false"
      />
      <Button
        label="Sí, cerrar sesión"
        icon="pi pi-check"
        severity="danger"
        @click="confirmLogout"
      />
    </template>
  </Dialog>
</template>

<style lang="scss" scoped></style>
