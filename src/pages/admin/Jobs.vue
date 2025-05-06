<script setup>
import { ProductService } from '@/services/ProductService';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref, nextTick, onBeforeMount, reactive, computed } from 'vue';
import Stepper from 'primevue/stepper';
import StepList from 'primevue/steplist';
import StepPanels from 'primevue/steppanels';
import Step from 'primevue/step';
import StepPanel from 'primevue/steppanel';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import InputNumber from 'primevue/inputnumber';
import Button from 'primevue/button';
import FileUpload from 'primevue/fileupload';
import DatePicker from 'primevue/datepicker';
import Select from 'primevue/select';
import { useEmpresaStore } from "@/stores/companiesStore";
import jobStore from "@/stores/jobsStore";
import { useMultimediaStore } from '@/stores/MultimediaStore';

// API calls
onBeforeMount(async () => {
    await companys.fetchEmpresas();
    await jobstate.fetchJobs();
    console.log(jobstate.jobs);
});

const toast = useToast();
const dt = ref();
const productDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const product = ref({
    titulo: '',
    descripcion: '',
    requisitos: [],
    competencia: [],
    ubicacion: '',
    salario: null,
    modalidad: '',
    fecha_inicio: null,
    fecha_fin: null,
    duracion: '',
    tipo: '',
    empresa: null,
    estado: 'Activo'
});
const selectedProducts = ref([]);
const filters = ref({ global: { value: null, matchMode: FilterMatchMode.CONTAINS } });
const modalidad = ['Medio Tiempo', 'Tiempo Completo', 'Remoto', 'Hibrido'];
const imageBack = ref({});
const companys = useEmpresaStore();
const jobstate = jobStore();
const submitted = ref(false);
const activeStep = ref('1');
const editar = ref(true);
const imagePreviewDialog = ref(false);
const previewImageUrl = ref('');
const multimediaStore = useMultimediaStore();

// Estado de tipo de trabajo (interno/externo)
const Tipo = [{ id: 0, tipo: 'Pasantia' }, { id: 1, tipo: 'Trabajo' }];

// Funciones de formato y lógica
function formatCurrency(value) {
    return value ? value.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : '';
}

function openNew() {
    product.value = {};
    submitted.value = false;
    productDialog.value = true;
    activeStep.value = '1';
    nextTick(() => { activeStep.value = '1'; });
}
function editProduct(job) {
    editar.value = false;
    console.log('Datos del trabajo recibidos:', job); // Para debug
    product.value = {
        titulo: job.Titulo,
        descripcion: job.Descripcion,
        requisitos: job.Requisitos,
        competencia: job.Competencia,
        ubicacion: job.Ubicacion,
        salario: job.Salario,
        modalidad: job.Modalidad,
        fecha_inicio: new Date(job.Fecha_Inicio),
        fecha_fin: job.Fecha_Fin ? new Date(job.Fecha_Fin) : null,
        duracion: job.Duracion,
        tipo: job.Tipo_Trabajo,
        empresa: job.Id_Empresa,
        estado: job.Estado,
        trabajo: job.Id_Trabajo,
        image: job.Nombre_Imagen || job.Imagen || null,
        imagenId: job.Id_Imagen || job.Id_Multimedia || null
    };
    console.log('Datos del producto después de editar:', product.value); // Para debug
    submitted.value = false;
    productDialog.value = true;
    activeStep.value = '1';
}

function hideDialog() {
    productDialog.value = false;
    submitted.value = false;
}
function validateForm() {
    const errors = {};
    if (!product.titulo) errors.titulo = "El título es requerido.";
    if (!product.descripcion) errors.descripcion = "La descripción es requerida.";
    if (!product.tipo) errors.tipo = "El tipo de trabajo es requerido.";
    if (!product.empresa) errors.empresa = "La empresa es requerida.";
    if (!product.fecha_inicio) errors.fecha_inicio = "La fecha de inicio es requerida.";
    if (!product.fecha_fin) errors.fecha_fin = "La fecha de fin es requerida.";
    if (!product.ubicacion) errors.ubicacion = "La ubicación es requerida.";
    if (!product.modalidad) errors.modalidad = "La modalidad es requerida.";
    if (!product.requisitos) errors.requisitos = "Los requisitos son requeridos.";
    if (!product.salario) errors.salario = "El salario es requerido.";
    if (!imageBack.value) errors.image = "La imagen es requerida.";
    if (!product.requisitos) errors.requisitos = "Los requisitos son requeridos.";
    return errors;
}


function validarCampos() {
    const errores = [];
    if (!imageBack.value) errores.push("La imagen es requerida.");
    return errores;
}
function saveProduct() {
    if (editar.value) {  // Si estamos creando un nuevo trabajo
        submitted.value = true;
        if (product.value.titulo?.trim()) {
            const Trabajo = new FormData();
            Trabajo.append('Titulo', product.value.titulo);
            Trabajo.append('Descripcion', product.value.descripcion);
            Trabajo.append('Requisitos', product.value.requisitos);
            Trabajo.append('Competencia', product.value.competencia);
            Trabajo.append('Ubicacion', product.value.ubicacion);
            Trabajo.append('Modalidad', product.value.modalidad);
            Trabajo.append('Salario', product.value.salario);
            Trabajo.append('Fecha_Inicio', new Date(product.value.fecha_inicio).toISOString());
            Trabajo.append('Fecha_Fin', product.value.fecha_fin ? new Date(product.value.fecha_fin).toISOString() : null);
            Trabajo.append('Duracion', product.value.duracion);
            Trabajo.append('Estado', product.value.estado);
            Trabajo.append('Tipo_Trabajo', product.value.tipo);
            Trabajo.append('Id_Empresa', product.value.empresa);
            Trabajo.append('imagenes', imageBack.value);
            

            try {
                jobstate.createJobs(Trabajo).then(() => {
                    toast.add({
                        severity: 'success',
                        summary: 'Éxito',
                        detail: 'Trabajo creado correctamente',
                        life: 3000
                    });
                    jobstate.fetchJobs();
                    productDialog.value = false;
                    product.value = {};
                    imageBack.value = null;
                }).catch(error => {
                    console.error('Error al crear el trabajo:', error);
                    toast.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'No se pudo crear el trabajo. Por favor, intente nuevamente.',
                        life: 3000
                    });
                });
            } catch (error) {
                console.error('Error inesperado:', error);
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'Ocurrió un error inesperado',
                    life: 3000
                });
            }
        }
    } else {  // Si estamos editando un trabajo existente
        submitted.value = true;
        const Trabajo = new FormData();
        Trabajo.append("_method", "PUT");
        Trabajo.append('Titulo', product.value.titulo);
        Trabajo.append('Descripcion', product.value.descripcion);
        Trabajo.append('Requisitos', product.value.requisitos);
        Trabajo.append('Competencia', product.value.competencia);
        Trabajo.append('Ubicacion', product.value.ubicacion);
        Trabajo.append('Modalidad', product.value.modalidad);
        Trabajo.append('Salario', product.value.salario);
        Trabajo.append('Fecha_Inicio', new Date(product.value.fecha_inicio).toISOString());
        Trabajo.append('Fecha_Fin', product.value.fecha_fin ? new Date(product.value.fecha_fin).toISOString() : null);
        Trabajo.append('Duracion', product.value.duracion);
        Trabajo.append('Estado', product.value.estado);
        Trabajo.append('Tipo_Trabajo', product.value.tipo);
        Trabajo.append('Id_Empresa', product.value.empresa);
        Trabajo.append('imagenes', imageBack.value)

        try {
            jobstate.updateJob(product.value.trabajo, Trabajo).then(() => {
                toast.add({
                    severity: 'success',
                    summary: 'Éxito',
                    detail: 'Trabajo actualizado correctamente',
                    life: 3000
                });
                jobstate.fetchJobs();
                productDialog.value = false;
                product.value = {};
                imageBack.value = null;
                editar.value = true;
            }).catch(error => {
                console.error('Error al actualizar el trabajo:', error);
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'No se pudo actualizar el trabajo. Por favor, intente nuevamente.',
                    life: 3000
                });
            });
        } catch (error) {
            console.error('Error inesperado:', error);
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Ocurrió un error inesperado',
                life: 3000
            });
        }
    }
}


function findIndexById(id) {
    return products.value.findIndex((product) => product.id === id);
}

function createId() {
    let id = '';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

function onImageSelect(event) {
    const file = event.files[0];
    imageBack.value = file;
    const reader = new FileReader();
    reader.onload = () => { product.value.image = reader.result; };
    reader.readAsDataURL(file);
}
//Funcionalidad de botones
function confirmDeleteProduct(trabajo) {
    product.value = trabajo;
    deleteProductDialog.value = true;

}

async function deleteProduct(id) {
    try {
        await jobstate.deleteJob(id); // 👈 Llamar a tu método de eliminar
        toast.add({ severity: 'success', summary: 'Eliminado', detail: 'Trabajo eliminado correctamente', life: 3000 });
        await jobstate.fetchJobs(); // Refrescar la tabla
        console.log('se elimino correctamente');
    } catch (error) {
        console.error(error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar', life: 3000 });
    }
}

function showImagePreview(imageUrl) {
    previewImageUrl.value = imageUrl;
    imagePreviewDialog.value = true;
}

async function deleteImage() {
    if (!editar.value) {
        if (product.value.image && product.value.imagenId) {
            try {
                // Primero eliminamos la imagen del servidor
                await multimediaStore.deleteMultimediaItem(product.value.imagenId);

                // Luego actualizamos el trabajo para remover la referencia a la imagen
                const trabajoActualizado = {
                    ...product.value,
                    Nombre_Imagen: null,
                    Imagen: null,
                    Id_Imagen: null,
                    Id_Multimedia: null
                };

                // Actualizamos el trabajo en el backend
                await jobstate.updateJob(product.value.trabajo, trabajoActualizado);

                // Actualizamos el estado local
                product.value.image = null;
                product.value.imagenId = null;
                imageBack.value = null;

                // Actualizamos la lista de trabajos
                await jobstate.fetchJobs();

                toast.add({
                    severity: 'success',
                    summary: 'Éxito',
                    detail: 'Imagen eliminada correctamente',
                    life: 3000
                });
            } catch (error) {
                console.error('Error al eliminar la imagen:', error);
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'No se pudo eliminar la imagen. Por favor, intente nuevamente.',
                    life: 3000
                });
            }
        }
    }
    product.value.image = null;
    imageBack.value = null;
}

</script>

<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="Nuevo Trabajo" icon="pi pi-plus" severity="secondary" class="mr-2"
                        @click="openNew" />
                </template>
            </Toolbar>

            <DataTable v-model:selection="selectedProducts" :value="jobstate.jobs" dataKey="Id_Trabajo"
                :paginator="true" :rows="10" :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} trabajos">
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Gestión de Trabajos y Pasantías</h4>
                        <InputText v-model="filters['global'].value" placeholder="Buscar..." class="p-inputtext-sm" />
                    </div>
                </template>
                <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                <Column field="Titulo" header="Título" sortable style="min-width: 12rem"></Column>
                <Column field="Descripcion" header="Descripción" sortable style="min-width: 20rem"></Column>
                <Column header="Imagen" style="min-width: 100px">
                    <template #body="slotProps">
                        <div class="flex justify-center">
                            <img v-if="slotProps.data.Nombre_Imagen" :src="slotProps.data.Nombre_Imagen"
                                alt="Imagen del trabajo"
                                class="w-16 h-16 object-cover rounded-md cursor-pointer hover:scale-110 transition-transform duration-200"
                                @click="showImagePreview(slotProps.data.Nombre_Imagen)" />
                            <span v-else class="text-gray-400">Sin imagen</span>
                        </div>
                    </template>
                </Column>
                <Column field="Ubicacion" header="Ubicación" sortable style="min-width: 10rem"></Column>
                <Column field="Salario" header="Salario" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        {{ slotProps.data.Salario ? `Bs. ${slotProps.data.Salario}` : 'No especificado' }}
                    </template>
                </Column>
                <Column field="Modalidad" header="Modalidad" sortable style="min-width: 10rem"></Column>
                <Column field="Tipo_Trabajo" header="Tipo" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        <span
                            :class="slotProps.data.Tipo_Trabajo === '1' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'"
                            class="px-2 py-1 rounded-full text-sm">
                            {{ slotProps.data.Tipo_Trabajo === '1' ? 'Trabajo' : 'Pasantía' }}
                        </span>
                    </template>
                </Column>
                <Column field="Estado" header="Estado" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        <span
                            :class="slotProps.data.Estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                            class="px-2 py-1 rounded-full text-sm">
                            {{ slotProps.data.Estado }}
                        </span>
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 8rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2"
                            @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger"
                            @click="confirmDeleteProduct(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>
        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirmar Eliminación"
            :modal="true">
            <div class="flex flex-col items-center gap-4">
                <i class="pi pi-exclamation-triangle text-4xl text-red-500" />
                <span class="text-center">
                    ¿Estás seguro de eliminar el trabajo <b class="text-red-500">{{ product.titulo }}</b>?
                    <br>
                    <small class="text-gray-500">Esta acción no se puede deshacer.</small>
                </span>
            </div>
            <template #footer>
                <div class="flex justify-end gap-2">
                    <Button label="Cancelar" icon="pi pi-times" text @click="deleteProductDialog = false"
                        :disabled="loading" />
                    <Button label="Sí, eliminar" icon="pi pi-trash" class="p-button-danger"
                        @click="deleteProduct(product.Id_Trabajo); deleteProductDialog = false" :loading="loading" />
                </div>
            </template>
        </Dialog>

        <!-- Dialog para previsualizar imagen -->
        <Dialog v-model:visible="imagePreviewDialog" :style="{ width: '500px' }" header="Previsualización de Imagen"
            :modal="true">
            <div class="flex justify-center">
                <img :src="previewImageUrl" alt="Previsualización" class="max-w-full max-h-96 object-contain" />
            </div>
        </Dialog>

        <Dialog v-model:visible="productDialog" :style="{ width: '700px' }" header="Detalles del Trabajo" :modal="true"
            class="p-fluid">
            <Stepper v-model="activeStep">
                <StepList>
                    <Step value="1">Información Básica</Step>
                    <Step value="2">Detalles del Trabajo</Step>
                    <Step value="3">Fechas y Estado</Step>
                </StepList>

                <StepPanels>
                    <StepPanel v-slot="{ activateCallback }" value="1">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="titulo" class="block font-bold mb-2">Título*</label>
                                <InputText id="titulo" v-model.trim="product.titulo" required class="w-full" />
                                <small v-if="submitted && !product.titulo" class="text-red-500">El título es
                                    requerido.</small>
                            </div>
                            <div>
                                <label for="tipo" class="block font-bold mb-2">Tipo de oferta*</label>
                                <Select v-model="product.tipo" :options="Tipo" option-label="tipo" option-value="id"
                                    class="w-full" placeholder="Selecciona el tipo de trabajo" />
                                <small v-if="submitted && !product.tipo" class="text-red-500">El tipo de oferta es
                                    requerido.</small>
                            </div>
                            <div>
                                <label class="block font-bold mb-2">Empresa*</label>
                                <Select v-model="product.empresa" :options="companys.empresas" option-label="Nombre"
                                    option-value="Id_Empresa" class="w-full" placeholder="Selecciona la empresa" />
                                <small v-if="submitted && !product.empresa" class="text-red-500">La empresa es
                                    requerida.</small>
                            </div>
                        </div>
                        <div class="flex pt-6 justify-end">
                            <Button label="Siguiente" icon="pi pi-arrow-right" iconPos="right"
                                @click="activateCallback('2')" />
                        </div>
                    </StepPanel>

                    <StepPanel v-slot="{ activateCallback }" value="2">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="descripcion" class="block font-bold mb-2">Descripción*</label>
                                <Textarea id="descripcion" v-model="product.descripcion" rows="3" class="w-full" />
                                <small v-if="submitted && !product.descripcion" class="text-red-500">La descripción es
                                    requerida.</small>
                            </div>
                            <div>
                                <label for="requisitos" class="block font-bold mb-2">Requisitos*</label>
                                <Textarea id="requisitos" v-model="product.requisitos" class="w-full"
                                    placeholder="Ingrese los requisitos separados por comas" />
                                <small v-if="submitted && !product.requisitos" class="text-red-500">Los requisitos son
                                    requeridos.</small>
                            </div>
                            <div>
                                <label for="competencia" class="block font-bold mb-2">Competencias*</label>
                                <Textarea id="competencia" v-model="product.competencia" class="w-full"
                                    placeholder="Ingrese las competencias separadas por comas" />
                                <small v-if="submitted && !product.competencia" class="text-red-500">Las competencias
                                    son
                                    requeridas.</small>
                            </div>
                            <div>
                                <label for="ubicacion" class="block font-bold mb-2">Ubicación*</label>
                                <InputText id="ubicacion" v-model="product.ubicacion" class="w-full" />
                                <small v-if="submitted && !product.ubicacion" class="text-red-500">La ubicación es
                                    requerida.</small>
                            </div>
                            <div>
                                <label for="modalidad" class="block font-bold mb-2">Modalidad*</label>
                                <Select v-model="product.modalidad" :options="modalidad" class="w-full"
                                    placeholder="Selecciona la modalidad" />
                                <small v-if="submitted && !product.modalidad" class="text-red-500">La modalidad es
                                    requerida.</small>
                            </div>
                            <div>
                                <label for="salario" class="block font-bold mb-2">Salario*</label>
                                <InputNumber id="salario" v-model="product.salario" mode="decimal" :min="0"
                                    :maxFractionDigits="2" class="w-full" />
                                <small v-if="submitted && !product.salario" class="text-red-500">El salario es
                                    requerido.</small>
                            </div>
                        </div>
                        <div class="flex pt-6 justify-between">
                            <Button label="Anterior" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                            <Button label="Siguiente" icon="pi pi-arrow-right" iconPos="right"
                                @click="activateCallback('3')" />
                        </div>
                    </StepPanel>

                    <StepPanel v-slot="{ activateCallback }" value="3">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="fecha_inicio" class="block font-bold mb-2">Fecha de Inicio*</label>
                                <DatePicker id="fecha_inicio" v-model="product.fecha_inicio" class="w-full" />
                                <small v-if="submitted && !product.fecha_inicio" class="text-red-500">La fecha de inicio
                                    es
                                    requerida.</small>
                            </div>
                            <div>
                                <label for="fecha_fin" class="block font-bold mb-2">Fecha de fin</label>
                                <DatePicker id="fecha_fin" v-model="product.fecha_fin" class="w-full" />
                            </div>
                            <div>
                                <label for="duracion" class="block font-bold mb-2">Duración*</label>
                                <InputText id="duracion" v-model="product.duracion" class="w-full"
                                    placeholder="Ej: 3 meses, Indefinido" />
                                <small v-if="submitted && !product.duracion" class="text-red-500">La duración es
                                    requerida.</small>
                            </div>
                            <div>
                                <label for="estado" class="block font-bold mb-2">Estado*</label>
                                <Select v-model="product.estado" :options="['Activo', 'Inactivo']" class="w-full" />
                                <small v-if="submitted && !product.estado" class="text-red-500">El estado es
                                    requerido.</small>
                            </div>
                            <div class="flex flex-col items-center gap-4">
                                <label class="block font-bold mb-2">Imagen del trabajo</label>
                                <div class="flex flex-col items-center gap-4">
                                    <FileUpload mode="basic" name="demo[]" accept="image/*"
                                        chooseLabel="Seleccionar Imagen" @select="onImageSelect" auto />
                                    <div v-if="product.image" class="mt-2 relative group">
                                        <img :src="product.image" alt="Vista previa"
                                            class="w-32 h-32 object-cover border rounded-md cursor-pointer hover:scale-110 transition-transform duration-200"
                                            @click="showImagePreview(product.image)" />
                                        <div
                                            class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md flex items-center justify-center">
                                            <div class="flex flex-col items-center gap-2">
                                                <span class="text-white text-sm">Click para ampliar</span>
                                                <Button icon="pi pi-trash" severity="danger" rounded
                                                    @click.stop="deleteImage"
                                                    class="p-2 hover:bg-red-600 transition-colors duration-200" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="flex pt-6 justify-between">
                            <Button label="Anterior" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                            <div class="flex gap-2">
                                <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
                                <Button label="Guardar" icon="pi pi-check" @click="saveProduct" />
                            </div>
                        </div>
                    </StepPanel>
                </StepPanels>
            </Stepper>
        </Dialog>
    </div>
</template>

<style scoped>
.p-datatable {
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    border-radius: 0.5rem;
}

:deep(.p-button) {
    border-radius: 0.5rem;
}

:deep(.p-dialog) {
    border-radius: 1rem;
}

:deep(.p-inputtext) {
    border-radius: 0.5rem;
}

:deep(.p-dropdown) {
    border-radius: 0.5rem;
}

:deep(.p-dialog-content) {
    padding: 1.5rem;
}

:deep(.p-dialog .p-dialog-header) {
    padding: 1rem 1.5rem;
}

:deep(.p-dialog .p-dialog-footer) {
    padding: 1rem 1.5rem;
}

:deep(.p-fileupload) {
    border-radius: 0.5rem;
}

:deep(.p-fileupload-buttonbar) {
    background: transparent;
    border: none;
    padding: 0;
}

:deep(.p-fileupload-content) {
    border: none;
    padding: 0;
}

:deep(.p-button.p-button-danger) {
    background-color: #ef4444;
    border-color: #ef4444;
}

:deep(.p-button.p-button-danger:hover) {
    background-color: #dc2626;
    border-color: #dc2626;
}

:deep(.p-button.p-button-danger:focus) {
    box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
}
</style>