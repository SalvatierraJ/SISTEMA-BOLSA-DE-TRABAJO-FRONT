<script setup>
import { ref } from 'vue';

import AppMenuItem from './AppMenuItem.vue';
import { label } from '@primeuix/themes/aura/metergroup';

const model = ref([
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/admin' }]
    },
    {
        label: 'Empresa',
        icon: 'pi pi-fw pi-briefcase',
        items:[
            { label: 'Lista General', icon: 'pi pi-fw pi-list', to: '/Empresas' },
            { label: 'Crear Empresa', icon: 'pi pi-fw pi-plus', to: '/empresa/crear' },
            { label: 'Actualizar Empresa', icon: 'pi pi-fw pi-pencil', to: '/empresa/actualizar' }
        ]
    },

    {
        label: 'Trabajos',
        icon: 'pi pi-fw pi-briefcase',
        items:[
            { label: 'Lista General', icon: 'pi pi-fw pi-list', to: '/Trabajos'},
            { label: 'Crear Trabajo', icon: 'pi pi-fw pi-plus', to: '/Trabajos/crear' },
            { label: 'Actualizar Trabajo', icon: 'pi pi-fw pi-pencil', to: '/Trabajos/actualizar' }
        ]
    },
    {
        label: 'Usuario',
        icon: 'pi pi-fw pi-user',
        items: [
        { label: 'Lista General', icon: 'pi pi-fw pi-list', to: '/Usuarios' },
            {label: 'LogOut', icon: 'pi pi-fw pi-sign-out', to: '/logout'},
        ]
    }

]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>
</template>

<style lang="scss" scoped></style>
