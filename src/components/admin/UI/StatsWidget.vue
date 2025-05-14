<script setup>
import { ref, onMounted, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import JobStore from '@/stores/jobsStore';
import { computed } from 'vue'; 
import { useUserStore } from '@/stores/userStore';

const jobsStore = JobStore();
const userStore = useUserStore();

onMounted(async ()=>{
    await userStore.fetchAllStudents();
    await jobsStore.getPasantias();
    await jobsStore.getTrabajos();
});

const totalPasantiasHoy = computed(() => {
  const hoy = new Date().toISOString().split('T')[0];
  return jobsStore.pasantias?.filter(pasantia => pasantia.created_at?.startsWith(hoy)).length ?? 0;
});
const totalTrabajosHoy = computed(() => {
  const hoy = new Date().toISOString().split('T')[0];
  return jobsStore.jobs?.filter(job => job.created_at?.startsWith(hoy)).length ?? 0;
});
const totalEstudiantesRegistradorsHoy = computed(() => {
  const hoy = new Date().toISOString().split('T')[0];
  return userStore.users?.filter(user => user.created_at?.startsWith(hoy)).length ?? 0;
});
</script>
<template>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Total De Pasantias Activas </span>
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">  {{ jobsStore.pasantias?.length ?? 0 }}</div>
                </div>
                <div class="flex items-center justify-center bg-blue-100 dark:bg-blue-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-book text-blue-500 !text-xl"></i>
                </div>
            </div>
            <span class="text-primary font-medium">{{totalPasantiasHoy}} Nuevas </span>
            <span class="text-muted-color">Pasantias agregadas</span>
        </div>
    </div>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Total de Trabajos Publicados</span>
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">{{ jobsStore.jobs?.length ?? 0 }}</div>
                </div>
                <div class="flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-briefcase text-orange-500 !text-xl"></i>
                </div>
            </div>
            <span class="text-primary font-medium">{{totalTrabajosHoy }} Nuevos </span>
            <span class="text-muted-color">Trabajos publicados</span>
        </div>
    </div>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Estudiantes Registrados</span>
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl"> {{ userStore.users?.length ?? 0 }}</div>
                </div>
                <div class="flex items-center justify-center bg-cyan-100 dark:bg-cyan-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-users text-cyan-500 !text-xl"></i>
                </div>
            </div>
            <span class="text-primary font-medium">{{ totalEstudiantesRegistradorsHoy }} Estudiantes </span>
            <span class="text-muted-color">Registrados hoy en la plataforma </span>
        </div>
    </div>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Estudiantes que respondieron </span>
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">152  </div>
                </div>
                <div class="flex items-center justify-center bg-purple-100 dark:bg-purple-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-comment text-purple-500 !text-xl"></i>
                </div>
            </div>
            <span class="text-primary font-medium">85 Estudiantes </span>
            <span class="text-muted-color">Respondieron a las pasantias/Trabajos </span>
        </div>
    </div>
</template>
