<script setup>
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const loading = ref(false);
const activeTab = ref(0);
const heroIcons = ref([]);
const videos = ref([
    {
        id: 1,
        title: "Video de Ejemplo",
        description: "Este es un video de ejemplo para probar la funcionalidad",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
]);
const videoPreviewDialog = ref(false);
const selectedVideo = ref(null);

onMounted(() => {
    fetchHeroIcons();
    fetchVideos();
});

async function fetchHeroIcons() {
    try {
        const response = await fetch('http://sistema-bolsa-de-trabajo-backend.test/api/hero-icons');
        heroIcons.value = await response.json();
    } catch (error) {
        console.error('Error fetching hero icons:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los hero icons', life: 3000 });
    }
}

async function fetchVideos() {
    try {
        const response = await fetch('http://sistema-bolsa-de-trabajo-backend.test/api/videos');
        videos.value = await response.json();
    } catch (error) {
        console.error('Error fetching videos:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los videos', life: 3000 });
    }
}

async function toggleHeroIconStatus(icon) {
    loading.value = true;
    try {
        const response = await fetch(`http://sistema-bolsa-de-trabajo-backend.test/api/hero-icons/${icon.id}/toggle`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (response.ok) {
            await fetchHeroIcons();
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Estado del hero icon actualizado', life: 3000 });
        }
    } catch (error) {
        console.error('Error toggling hero icon status:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el estado', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function deleteHeroIcon(icon) {
    loading.value = true;
    try {
        const response = await fetch(`http://sistema-bolsa-de-trabajo-backend.test/api/hero-icons/${icon.id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            await fetchHeroIcons();
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Hero icon eliminado', life: 3000 });
        }
    } catch (error) {
        console.error('Error deleting hero icon:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el hero icon', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function toggleVideoStatus(video) {
    loading.value = true;
    try {
        const response = await fetch(`http://sistema-bolsa-de-trabajo-backend.test/api/videos/${video.id}/toggle`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        if (response.ok) {
            await fetchVideos();
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Estado del video actualizado', life: 3000 });
        }
    } catch (error) {
        console.error('Error toggling video status:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el estado', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function deleteVideo(video) {
    loading.value = true;
    try {
        const response = await fetch(`http://sistema-bolsa-de-trabajo-backend.test/api/videos/${video.id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            await fetchVideos();
            toast.add({ severity: 'success', summary: 'Éxito', detail: 'Video eliminado', life: 3000 });
        }
    } catch (error) {
        console.error('Error deleting video:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el video', life: 3000 });
    } finally {
        loading.value = false;
    }
}

function openVideoPreview(video) {
    selectedVideo.value = video;
    videoPreviewDialog.value = true;
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
</script>

<template>
    <div class="card">
        <TabView v-model:activeIndex="activeTab">
            <TabPanel header="Hero Icons">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card v-for="icon in heroIcons" :key="icon.id" class="hover:shadow-lg transition-shadow">
                        <template #header>
                            <img :src="`https://picsum.photos/1080/1080`" 
                                 :alt="icon.title" 
                                 class="w-full h-48 object-cover" />
                        </template>
                        <template #title>
                            {{ icon.title }}
                        </template>
                        <template #content>
                            <p class="text-gray-600">{{ icon.description }}</p>
                        </template>
                        <template #footer>
                            <div class="flex justify-between">
                                <Button :label="icon.is_active ? 'Desactivar' : 'Activar'" 
                                        :severity="icon.is_active ? 'warning' : 'success'"
                                        :loading="loading"
                                        @click="toggleHeroIconStatus(icon)" />
                                <Button icon="pi pi-trash" 
                                        severity="danger" 
                                        :loading="loading"
                                        @click="deleteHeroIcon(icon)" />
                            </div>
                        </template>
                    </Card>
                </div>
            </TabPanel>

            <TabPanel header="Videos">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card v-for="video in videos" :key="video.id" class="hover:shadow-lg transition-shadow">
                        <template #header>
                            <div class="relative w-full h-48 bg-gray-100 rounded-t-lg overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <i class="pi pi-video text-6xl text-blue-600"/>
                                </div>
                                <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                                    <Button icon="pi pi-play" 
                                            class="p-button-rounded p-button-text p-button-lg" 
                                            @click="openVideoPreview(video)" />
                                </div>
                            </div>
                        </template>
                        <template #title>
                            <div class="flex items-center justify-between">
                                <span>{{ video.title }}</span>
                                <Tag :value="video.is_active ? 'Activo' : 'Inactivo'" 
                                     :severity="video.is_active ? 'success' : 'danger'" />
                            </div>
                        </template>
                        <template #content>
                            <p class="text-gray-600 mb-2">{{ video.description }}</p>
                            <div class="text-sm text-gray-500">
                                <div class="flex items-center mb-1">
                                    <i class="pi pi-calendar mr-2" />
                                    <span>Publicado: {{ formatDate(video.created_at) }}</span>
                                </div>
                                <div class="flex items-center">
                                    <i class="pi pi-clock mr-2" />
                                    <span>Última actualización: {{ formatDate(video.updated_at) }}</span>
                                </div>
                            </div>
                        </template>
                        <template #footer>
                            <div class="flex justify-between">
                                <Button :label="video.is_active ? 'Desactivar' : 'Activar'" 
                                        :severity="video.is_active ? 'warning' : 'success'"
                                        :loading="loading"
                                        @click="toggleVideoStatus(video)" />
                                <Button icon="pi pi-trash" 
                                        severity="danger" 
                                        :loading="loading"
                                        @click="deleteVideo(video)" />
                            </div>
                        </template>
                    </Card>
                </div>

                <!-- Diálogo de previsualización de video -->
                <Dialog v-model:visible="videoPreviewDialog" 
                        :style="{ width: '90vw', maxWidth: '800px' }" 
                        :modal="true"
                        :closable="true"
                        :dismissableMask="true">
                    <template #header>
                        <div class="flex items-center">
                            <span class="text-xl font-bold">{{ selectedVideo?.title }}</span>
                        </div>
                    </template>
                    <div class="video-container">
                        <iframe v-if="selectedVideo" 
                                :src="selectedVideo.url" 
                                class="w-full h-[60vh]"
                                frameborder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen></iframe>
                    </div>
                </Dialog>
            </TabPanel>
        </TabView>
    </div>
</template>

<style scoped>
.video-container {
    position: relative;
    padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
    height: 0;
    overflow: hidden;
}

.video-container iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}
</style>
