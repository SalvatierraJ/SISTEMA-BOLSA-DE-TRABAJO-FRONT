<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useMultimediaStore } from '@/stores/MultimediaStore';

const toast = useToast();
const loading = ref(false);
const activeTab = ref(0);
const multimedias = useMultimediaStore();
const videoPreviewDialog = ref(false);
const selectedVideo = ref(null);
const heroIconDialog = ref(false);
const videoDialog = ref(false);
const editDialog = ref(false);
const editingMultimedia = ref({
    Id_Multimedia: null,
    Titulo: '',
    Descripcion: '',
    Nombre: null,
    NombrePreview: null,
    Tipo: '',
    Estado: 'Activo',
});
const newHeroIcon = ref({
    Titulo: '',
    Descripcion: '',
    Nombre: null,
    NombrePreview: null,
    Tipo: 'heroicon',
    Estado: 'Activo',
});
const newVideo = ref({
    Titulo: '',
    Descripcion: '',
    Nombre: null,
    NombrePreview: null,
    Tipo: 'Video',
    Estado: 'Activo',
});

onMounted(() => {
    if (multimedias.multimediaItems.length === 0) {
        multimedias.fetchHeroIcons();
        multimedias.fetchVideos();
    }
});

onUnmounted(() => {
    multimedias.multimediaItems = [];
});

function openVideoPreview(video) {
    selectedVideo.value = video;
    videoPreviewDialog.value = true;
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

function openNewHeroIcon() {
    newHeroIcon.value = {
        Titulo: '',
        Descripcion: '',
        Nombre: null,
        NombrePreview: null,
        Tipo: 'heroicon',
        Estado: 'Activo',
    };
    heroIconDialog.value = true;
}

function openNewVideo() {
    newVideo.value = {
        Titulo: '',
        Descripcion: '',
        Nombre: null,
        NombrePreview: null,
        Tipo: 'Video',
        Estado: 'Activo',
    };
    videoDialog.value = true;
}

function handleHeroIconImage(event) {
    const file = event.target.files[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg')) {
        newHeroIcon.value.Nombre = file;
        newHeroIcon.value.NombrePreview = URL.createObjectURL(file);
    } else {
        toast.add({ severity: 'warn', summary: 'Archivo inválido', detail: 'Solo se permiten imágenes PNG o JPG', life: 3000 });
    }
}

function handleVideoFile(event) {
    const file = event.target.files[0];
    if (file && (file.type === 'video/mp4' || file.type === 'video/webm' || file.type === 'video/ogg')) {
        newVideo.value.Nombre = file;
        newVideo.value.NombrePreview = URL.createObjectURL(file);
    } else {
        toast.add({ severity: 'warn', summary: 'Archivo inválido', detail: 'Solo se permiten videos en formato MP4, WebM u OGG', life: 3000 });
    }
}

function editMultimedia(item) {
    editingMultimedia.value = { ...item };
    if (item.Tipo === 'heroicon' && item.Nombre) {
        editingMultimedia.value.NombrePreview = item.Nombre;
    }
    editDialog.value = true;
}

function handleEditHeroIconImage(event) {
    const file = event.target.files[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg')) {
        editingMultimedia.value.Nombre = file;
        editingMultimedia.value.NombrePreview = URL.createObjectURL(file);
    } else {
        toast.add({ severity: 'warn', summary: 'Archivo inválido', detail: 'Solo se permiten imágenes PNG o JPG', life: 3000 });
    }
}

function handleEditVideoFile(event) {
    const file = event.target.files[0];
    if (file && (file.type === 'video/mp4' || file.type === 'video/webm' || file.type === 'video/ogg')) {
        editingMultimedia.value.Nombre = file;
        editingMultimedia.value.NombrePreview = URL.createObjectURL(file);
    } else {
        toast.add({ severity: 'warn', summary: 'Archivo inválido', detail: 'Solo se permiten videos en formato MP4, WebM u OGG', life: 3000 });
    }
}

async function saveEditedMultimedia() {
    if (!editingMultimedia.value.Titulo || !editingMultimedia.value.Descripcion || (!editingMultimedia.value.Nombre && editingMultimedia.value.Tipo === 'heroicon')) {
        toast.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, completa todos los campos y selecciona una imagen para Hero Icon.', life: 3000 });
        return;
    }
    if (!editingMultimedia.value.Titulo || !editingMultimedia.value.Descripcion || (!editingMultimedia.value.Nombre && editingMultimedia.value.Tipo === 'Video')) {
        toast.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, completa todos los campos y selecciona un video.', life: 3000 });
        return;
    }

    loading.value = true;
    try {
        const formData = new FormData();
        formData.append('Titulo', editingMultimedia.value.Titulo);
        formData.append('Descripcion', editingMultimedia.value.Descripcion);
        formData.append('Tipo', editingMultimedia.value.Tipo);
        formData.append('Estado', editingMultimedia.value.Estado);

        if (editingMultimedia.value.Nombre instanceof File) {
            formData.append('Nombre', editingMultimedia.value.Nombre);
        } else if (editingMultimedia.value.Tipo === 'Video' && editingMultimedia.value.Nombre) {
            formData.append('Nombre', editingMultimedia.value.Nombre);
        }

        await multimedias.updateMultimedia(editingMultimedia.value.Id_Multimedia, formData);
        toast.add({ severity: 'success', summary: 'Multimedia actualizado', detail: 'El multimedia se ha actualizado correctamente.', life: 3000 });
        editDialog.value = false;
        multimedias.multimediaItems = [];
        multimedias.fetchHeroIcons();
        multimedias.fetchVideos();
    } catch (error) {
        console.error('Error al actualizar multimedia:', error);
        toast.add({ severity: 'error', summary: 'Error al actualizar', detail: 'Hubo un problema al actualizar el multimedia.', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function deleteMultimedia(item) {
    loading.value = true;
    try {
        await multimedias.deleteMultimediaItem(item.Id_Multimedia);
        toast.add({ severity: 'success', summary: 'Archivo eliminado', detail: 'El archivo se ha eliminado correctamente.', life: 3000 });
    } catch (error) {
        console.error('Error al eliminar el archivo:', error);
        toast.add({ severity: 'error', summary: 'Error al eliminar', detail: 'Hubo un problema al eliminar el multimedia.', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function saveHeroIcon() {
    if (!newHeroIcon.value.Titulo || !newHeroIcon.value.Descripcion || !newHeroIcon.value.Nombre) {
        toast.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, completa todos los campos y selecciona una imagen.', life: 3000 });
        return;
    }

    loading.value = true;
    try {
        const formData = new FormData();
        formData.append('Titulo', newHeroIcon.value.Titulo);
        formData.append('Descripcion', newHeroIcon.value.Descripcion);
        formData.append('Nombre', newHeroIcon.value.Nombre);
        formData.append('Tipo', newHeroIcon.value.Tipo);
        formData.append('Estado', newHeroIcon.value.Estado);
        await multimedias.addMultimedia(formData);
        toast.add({ severity: 'success', summary: 'Hero Icon creado', detail: 'El hero icon se ha guardado correctamente.', life: 3000 });
        heroIconDialog.value = false;
    } catch (error) {
        console.error('Error al guardar Hero Icon:', error);
        toast.add({ severity: 'error', summary: 'Error al guardar', detail: 'Hubo un problema al guardar el hero icon.', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function saveVideo() {
    if (!newVideo.value.Titulo || !newVideo.value.Descripcion || !newVideo.value.Nombre) {
        toast.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, completa todos los campos y selecciona un video.', life: 3000 });
        return;
    }

    loading.value = true;
    try {
        const formData = new FormData();
        formData.append('Titulo', newVideo.value.Titulo);
        formData.append('Descripcion', newVideo.value.Descripcion);
        formData.append('Nombre', newVideo.value.Nombre);
        formData.append('Tipo', newVideo.value.Tipo);
        formData.append('Estado', newVideo.value.Estado);
        await multimedias.addMultimedia(formData);
        toast.add({ severity: 'success', summary: 'Video creado', detail: 'El video se ha guardado correctamente.', life: 3000 });
        videoDialog.value = false;
    } catch (error) {
        console.error('Error al guardar video:', error);
        toast.add({ severity: 'error', summary: 'Error al guardar', detail: 'Hubo un problema al guardar el video.', life: 3000 });
    } finally {
        loading.value = false;
    }
}

async function changeStatus(item) {
    loading.value = true;
    try {
        const response = await multimedias.updateMultimediaState(item.Id_Multimedia);
        item.Estado = response.nuevo_estado;
        toast.add({ severity: 'success', summary: 'Estado actualizado', detail: `El estado del multimedia se ha cambiado a ${item.Estado}.`, life: 3000 });
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error al actualizar el estado', detail: 'Hubo un problema al actualizar el estado.', life: 3000 });
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <div class="card">
        <TabView v-model:activeIndex="activeTab">
            <TabPanel header="Hero Icons">
                <div class="mb-4">
                    <Button label="Nuevo Hero Icon" icon="pi pi-plus" @click="openNewHeroIcon" />
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card v-for="icon in multimedias.multimediaItems.filter(item => item && item.Tipo === 'heroicon')" :key="icon?.Id_Multimedia" class="hover:shadow-lg transition-shadow">
                        <template #header>
                            <img :src="icon.Nombre"
                                 :alt="'Hero Icon'"
                                 class="w-full h-48 object-cover"
                                 v-if="icon.Nombre" />
                            <div v-else class="w-full h-48 bg-gray-100 flex items-center justify-center">
                                <i class="pi pi-image text-5xl text-gray-500"></i>
                            </div>
                        </template>
                        <template #title>
                            {{ icon.Titulo }}
                            <Tag :value="icon.Estado" :severity="icon.Estado === 'Activo' ? 'success' : 'danger'" />
                        </template>
                        <template #content>
                            <p class="text-gray-600">{{ icon.Descripcion }}</p>
                        </template>
                        <template #footer>
                            <div class="flex justify-between">
                                <Button :label="icon.Estado === 'Activo' ? 'Desactivar' : 'Activar'"
                                        :severity="icon.Estado === 'Activo' ? 'warning' : 'success'"
                                        :loading="loading"
                                        @click="changeStatus(icon)" />
                                <div class="flex gap-2">
                                    <Button icon="pi pi-pencil"
                                            severity="info"
                                            :loading="loading"
                                            @click="editMultimedia(icon)" />
                                    <Button icon="pi pi-trash"
                                            severity="danger"
                                            :loading="loading"
                                            @click="deleteMultimedia(icon)" />
                                </div>
                            </div>
                        </template>
                    </Card>
                </div>

                <Dialog v-model:visible="heroIconDialog" header="Nuevo Hero Icon" :modal="true" :style="{ width: '500px' }" :closable="!loading">
                    <div class="grid grid-cols-1 gap-4">
                        <div>
                            <label>Título</label>
                            <InputText v-model="newHeroIcon.Titulo" class="w-full" />
                        </div>
                        <div>
                            <label>Descripción</label>
                            <Textarea v-model="newHeroIcon.Descripcion" class="w-full" rows="3" />
                        </div>
                        <div>
                            <label class="font-bold mb-2 block">Imagen (PNG/JPG)</label>
                            <div class="border-2 border-dashed border-gray-400 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition"
                                 @click="$refs.heroIconInputNew?.click()">
                                <i class="pi pi-image text-4xl mb-2 text-gray-500" />
                                <span class="text-gray-600">Haz clic aquí para seleccionar una imagen</span>
                                <small class="text-gray-400">Formatos permitidos: .png, .jpg</small>
                                <input type="file" ref="heroIconInputNew" accept="image/png, image/jpeg" @change="handleHeroIconImage"
                                       class="hidden" />
                            </div>
                            <div v-if="newHeroIcon.NombrePreview" class="mt-4 flex flex-col items-center gap-2">
                                <img :src="newHeroIcon.NombrePreview" alt="Vista previa"
                                     class="rounded-xl shadow-md border border-gray-300"
                                     style="max-width: 150px; max-height: 150px;" />
                            </div>
                        </div>
                    </div>
                    <template #footer>
                        <Button label="Cancelar" icon="pi pi-times" text @click="heroIconDialog = false" :disabled="loading" />
                        <Button label="Guardar" icon="pi pi-check" @click="saveHeroIcon" :loading="loading" />
                    </template>
                </Dialog>
            </TabPanel>

            <TabPanel header="Videos">
                <div class="mb-4">
                    <Button label="Nuevo Video" icon="pi pi-plus" @click="openNewVideo" />
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card v-for="video in multimedias.multimediaItems.filter(item => item && item.Tipo === 'Video')" :key="video?.Id_Multimedia" class="hover:shadow-lg transition-shadow">
                        <template #header>
                            <div class="relative w-full h-48 bg-gray-100 rounded-t-lg overflow-hidden">
                                <video v-if="video.Nombre" 
                                       :src="video.Nombre" 
                                       class="w-full h-full object-cover"
                                       preload="metadata">
                                </video>
                                <div v-else class="absolute inset-0 flex items-center justify-center">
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
                                <span>{{ video.Titulo }}</span>
                                <Tag :value="video.Estado" :severity="video.Estado === 'Activo' ? 'success' : 'danger'" />
                            </div>
                        </template>
                        <template #content>
                            <p class="text-gray-600 mb-2">{{ video.Descripcion }}</p>
                            <div class="text-sm text-gray-500">
                                <div class="flex items-center mb-1">
                                    <i class="pi pi-calendar mr-2" />
                                    <span>Publicado: {{ formatDate(video.created_at) }}</span>
                                </div>
                                <div class="flex items-center">
                                    <i class="pipi-clock mr-2" />
                                    <span>Última actualización: {{ formatDate(video.updated_at) }}</span>
                                </div>
                            </div>
                        </template>
                        <template #footer>
                            <div class="flex justify-between">
                                <Button :label="video.Estado === 'Activo' ? 'Desactivar' : 'Activar'"
                                        :severity="video.Estado === 'Activo' ? 'warning' : 'success'"
                                        :loading="loading"
                                        @click="changeStatus(video)" />
                                <div class="flex gap-2">
                                    <Button icon="pi pi-pencil"
                                            severity="info"
                                            :loading="loading"
                                            @click="editMultimedia(video)" />
                                    <Button icon="pi pi-trash"
                                            severity="danger"
                                            :loading="loading"
                                            @click="deleteMultimedia(video)" />
                                </div>
                            </div>
                        </template>
                    </Card>
                </div>

                <Dialog v-model:visible="videoDialog" header="Nuevo Video" :modal="true" :style="{ width: '500px' }" :closable="!loading">
                    <div class="grid grid-cols-1 gap-4">
                        <div>
                            <label>Título</label>
                            <InputText v-model="newVideo.Titulo" class="w-full" />
                        </div>
                        <div>
                            <label>Descripción</label>
                            <Textarea v-model="newVideo.Descripcion" class="w-full" rows="3" />
                        </div>
                        <div>
                            <label class="font-bold mb-2 block">Video (MP4/WebM/OGG)</label>
                            <div class="border-2 border-dashed border-gray-400 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition"
                                 @click="$refs.videoInputNew?.click()">
                                <i class="pi pi-video text-4xl mb-2 text-gray-500" />
                                <span class="text-gray-600">Haz clic aquí para seleccionar un video</span>
                                <small class="text-gray-400">Formatos permitidos: .mp4, .webm, .ogg</small>
                                <input type="file" ref="videoInputNew" accept="video/mp4,video/webm,video/ogg" @change="handleVideoFile"
                                       class="hidden" />
                            </div>
                            <div v-if="newVideo.NombrePreview" class="mt-4">
                                <video :src="newVideo.NombrePreview" controls class="w-full rounded-lg shadow-md border border-gray-300" />
                            </div>
                        </div>
                    </div>
                    <template #footer>
                        <Button label="Cancelar" icon="pi pi-times" text @click="videoDialog = false" :disabled="loading" />
                        <Button label="Guardar" icon="pi pi-check" @click="saveVideo" :loading="loading" />
                    </template>
                </Dialog>

                <Dialog v-model:visible="videoPreviewDialog"
                        :style="{ width: '90vw', maxWidth: '800px' }"
                        :modal="true"
                        :closable="true"
                        :dismissableMask="true">
                    <template #header>
                        <div class="flex items-center">
                            <span class="text-xl font-bold">{{ selectedVideo?.Titulo }}</span>
                        </div>
                    </template>
                    <div class="video-container">
                        <iframe v-if="selectedVideo"
                                :src="selectedVideo.Nombre" class="w-full h-[60vh]"
                                frameborder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen></iframe>
                    </div>
                </Dialog>
            </TabPanel>
        </TabView>

        <Dialog v-model:visible="editDialog" :header="editingMultimedia.Tipo === 'heroicon' ? 'Editar Hero Icon' : 'Editar Video'" :modal="true" :style="{ width: '500px' }" :closable="!loading">
            <div class="grid grid-cols-1 gap-4">
                <div>
                    <label>Título</label>
                    <InputText v-model="editingMultimedia.Titulo" class="w-full" />
                </div>
                <div>
                    <label>Descripción</label>
                    <Textarea v-model="editingMultimedia.Descripcion" class="w-full" rows="3" />
                </div>
                <div v-if="editingMultimedia.Tipo === 'heroicon'">
                    <label class="font-bold mb-2 block">Imagen (PNG/JPG)</label>
                    <div class="border-2 border-dashed border-gray-400 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition"
                         @click="$refs.editHeroIconInput?.click()">
                        <i class="pi pi-image text-4xl mb-2 text-gray-500" />
                        <span class="text-gray-600">Haz clic aquí para seleccionar una nueva imagen</span>
                        <small class="text-gray-400">Formatos permitidos: .png, .jpg</small>
                        <input type="file" ref="editHeroIconInput" accept="image/png, image/jpeg" @change="handleEditHeroIconImage"
                               class="hidden" />
                    </div>
                    <div v-if="editingMultimedia.NombrePreview" class="mt-4 flex flex-col items-center gap-2">
                        <img :src="editingMultimedia.NombrePreview" alt="Vista previa"
                             class="rounded-xl shadow-md border border-gray-300"
                             style="max-width: 150px; max-height: 150px;" />
                    </div>
                </div>
                <div v-else-if="editingMultimedia.Tipo === 'Video'">
                    <label class="font-bold mb-2 block">Video (MP4/WebM/OGG)</label>
                    <div class="border-2 border-dashed border-gray-400 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition"
                         @click="$refs.editVideoInput?.click()">
                        <i class="pi pi-video text-4xl mb-2 text-gray-500" />
                        <span class="text-gray-600">Haz clic aquí para seleccionar un nuevo video</span>
                        <small class="text-gray-400">Formatos permitidos: .mp4, .webm, .ogg</small>
                        <input type="file" ref="editVideoInput" accept="video/mp4,video/webm,video/ogg" @change="handleEditVideoFile"
                               class="hidden" />
                    </div>
                    <div v-if="editingMultimedia.NombrePreview" class="mt-4">
                        <video :src="editingMultimedia.NombrePreview" controls class="w-full rounded-lg shadow-md border border-gray-300" />
                    </div>
                </div>
            </div>
            <template #footer>
                <Button label="Cancelar" icon="pi pi-times" text @click="editDialog = false" :disabled="loading" />
                <Button label="Guardar" icon="pi pi-check" @click="saveEditedMultimedia" :loading="loading" />
            </template>
        </Dialog>
    </div>
</template>

<style scoped>
.video-container {
    position: relative;
    padding-bottom: 56.25%; /* Proporción 16:9 para el iframe */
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