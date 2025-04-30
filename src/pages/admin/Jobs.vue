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
const product = ref({});
const selectedProducts = ref([]);
const filters = ref({ global: { value: null, matchMode: FilterMatchMode.CONTAINS } });
const modalidad = ['Medio Tiempo', 'Tiempo Completo', 'Remoto', 'Hibrido'];
const imageBack = ref({});
const companys = useEmpresaStore();
const jobstate = jobStore();
const submitted = ref(false);
const activeStep = ref('1');
const editar = ref(true);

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
function editProduct(id) {
    editar.value = false;
    product.value = {}; 
    submitted.value = false;
    productDialog.value = true;
    console.log(id);
    const trabajo = id;

    if (trabajo) {
        product.value = {
            id_trabajo: trabajo.Id_Trabajo,
            titulo: trabajo.Titulo,
            descripcion: trabajo.Descripcion,
            requisitos: trabajo.Requisitos,
            competencias: trabajo.Competencias,
            ubicacion: trabajo.Ubicacion,
            salario: trabajo.Salario,
            categoria: trabajo.Categoria,
            modalidad: trabajo.Modalidad,
            fecha_inicio: trabajo.Fecha_Inicio,
            fecha_fin: trabajo.Fecha_Final,
            duracion: trabajo.Duracion,
            tipo: trabajo.Tipo,
            empresa: trabajo.Id_Empresa,
            trabajo: trabajo.Id_Trabajo,
            image: trabajo.Imagen,
        };
    }
    activeStep.value = '1';  } 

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
    if (!product.value.titulo) errores.push("El título es requerido.");
    if (!product.value.tipo && product.value.tipo !== 0) errores.push("El tipo es requerido.");
    if (!product.value.empresa) errores.push("La empresa es requerida.");
    if (!product.value.descripcion) errores.push("La descripción es requerida.");
    if (!product.value.requisitos) errores.push("Los requisitos son requeridos.");
    if (!product.value.ubicacion) errores.push("La ubicación es requerida.");
    if (!product.value.modalidad) errores.push("La modalidad es requerida.");
    if (!product.value.salario) errores.push("El salario es requerido.");
    if (!product.value.fecha_inicio) errores.push("La fecha de inicio es requerida.");
    if (!product.value.fecha_fin) errores.push("La fecha de fin es requerida.");
    if (!product.value.fecha_fin) errores.push("La fecha de fin es requerida.");
    if (!imageBack.value) errores.push("La imagen es requerida.");
    return errores;
}
function saveProduct() {    
    const error = validateForm();
    if (Object.keys(error).length > 0) {
        for (const key in error) {
            toast.add({ severity: 'error', summary: 'Error', detail: error[key], life: 3000 });
        }
        return;
    }
    if (editar.value) {  // Si estamos creando un nuevo trabajo
        submitted.value = true;
        if (product?.value.titulo?.trim()) {
            product.value.id = createId(); // Asigna un id nuevo
            product.value.code = createId(); // Asigna un código nuevo
            product.value.image = 'product-placeholder.svg';  // Imagen por defecto
            product.value.inventoryStatus = product.value.inventoryStatus ? product.value.inventoryStatus.value : 'INSTOCK';

            const Trabajo = new FormData();
            Trabajo.append('Titulo', product.value.titulo);
            Trabajo.append('Descripcion', product.value.descripcion);
            Trabajo.append('Requisitos', product.value.requisitos);
            Trabajo.append('Ubicacion', product.value.ubicacion);
            Trabajo.append('Modalidad', product.value.modalidad);
            Trabajo.append('Salario', product.value.salario);
            Trabajo.append('Categoria', product.value.categoria);
            Trabajo.append('Tipo', product.value.tipo);
            Trabajo.append('Empresa', product.value.empresa);
            Trabajo.append('Fecha_Inicio', new Date(product.value.fecha_inicio).toISOString());
            Trabajo.append('Fecha_Final', new Date(product.value.fecha_fin).toISOString());
            Trabajo.append('imagenes[]', imageBack.value);

            try {
                jobstate.createJobs(Trabajo);
                nextTick(() => {
                    toast.add({ severity: 'success', summary: 'Successful', detail: 'Trabajo Creado', life: 3000 });
                    jobstate.fetchJobs();
                });
            } catch (error) {
                console.log(error);
                console.log(jobstate.error);
            }
            product.value.image = null;
        }
        productDialog.value = false;  // Cierra el modal después de crear
        product.value = {};  // Resetea el objeto
    } else {  // Si estamos editando un trabajo existente
        console.log("EDITANDO UN TRABAJO");
        submitted.value = true;
        product.value.image = 'product-placeholder.svg';
        product.value.inventoryStatus = product.value.inventoryStatus ? product.value.inventoryStatus.value : 'INSTOCK';

        /*const Trabajo = new FormData();
        Trabajo.append('Titulo', product.value.titulo);
        Trabajo.append('Descripcion', product.value.descripcion);
        Trabajo.append('Requisitos', product.value.requisitos);
        Trabajo.append('Ubicacion', product.value.ubicacion);
        Trabajo.append('Modalidad', product.value.modalidad);
        Trabajo.append('Salario', product.value.salario);
        Trabajo.append('Categoria', product.value.categoria);
        Trabajo.append('Tipo', product.value.tipo);
        Trabajo.append('Empresa', product.value.empresa);
        Trabajo.append('Fecha_Inicio', new Date(product.value.fecha_inicio).toISOString());
        Trabajo.append('Fecha_Final', new Date(product.value.fecha_fin).toISOString());
        Trabajo.append('imagenes', product.value.image);
        Trabajo.append("Id_Trabajo", product.value.trabajo);
        console.log("UPDATE JOB", Trabajo.data);
        console.log("ID JOB", product.value.trabajo);   */
        const Trabajo = {
  Titulo: product.value.titulo,
  Descripcion: product.value.descripcion,
  Requisitos: product.value.requisitos,
  Ubicacion: product.value.ubicacion,
  Modalidad: product.value.modalidad,
  Salario: product.value.salario,
  Categoria: product.value.categoria,
  Tipo: product.value.tipo.toString(),
  Empresa: product.value.empresa,
  Fecha_Inicio: new Date(product.value.fecha_inicio).toISOString(),
  Fecha_Final: new Date(product.value.fecha_fin).toISOString(),
  Imagen: imageBack.value, // o el campo correcto
  Id_Trabajo: product.value.trabajo,
};
jobstate.updateJob(product.value.trabajo, Trabajo);
        try {
            jobstate.updateJob( product.value.trabajo, Trabajo);
            nextTick(() => {
                toast.add({ severity: 'success', summary: 'Successful', detail: 'Trabajo Editado', life: 3000 });
                jobstate.fetchJobs();
            });
        } catch (error) {
            console.log(error);
            console.log(jobstate.error);
        }

        editar.value = !editar.value;  // Cambia el estado de "editar"
        product.value.image = null;
        productDialog.value = false;  // Cierra el modal después de editar
        product.value = {};  // Resetea el objeto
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
    if (confirm(`¿Estás seguro de eliminar el trabajo: ${trabajo.titulo}?`)) {
        deleteProduct(trabajo.Id_Trabajo);
    }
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

</script>

<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts.length" />
                </template>
            </Toolbar>

            <DataTable v-model:selection="selectedProducts" :value="jobstate.jobs" dataKey="Id_Trabajo" :paginator="true"
                :rows="10" :filters="filters" paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]" currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products">
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Manage Products</h4>
                        <InputText v-model="filters['global'].value" placeholder="Search..." class="p-inputtext-sm" />
                    </div>
                </template>
                <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                <Column field="Id_Trabajo" header="Id" sortable style="min-width: 8rem"></Column>
                <Column field="Titulo" header="Titulo" sortable style="min-width: 12rem"></Column>
                <Column field="Descripcion" header="Descripcion" sortable style="min-width: 20rem"></Column>
                <Column header="Image">
    <template #body="slotProps">
        <img :src="`${slotProps.data.Nombre_Imagen}`" alt="Icono" class="rounded" style="width: 64px" />
    </template>
</Column>
                <Column field="Ubicacion" header="Ubicación" sortable style="min-width: 15rem"></Column>
                <Column field="Salario" header="Salario" sortable style="min-width: 10rem"></Column>
                <Column field="Modalidad" header="Modalidad" sortable style="min-width: 15rem"></Column>
                <Column field="Fecha_Inicio" header="Fecha Inicio" sortable style="min-width: 12rem"></Column>
                <Column field="Fecha_Fin" header="Fecha Final" sortable style="min-width: 12rem"></Column>

                <Column field="Tipo_Trabajo" header="Tipo de trabajo" sortable style="min-width: 12rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDeleteProduct(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="productDialog" :style="{ width: '600px' }" header="Detalles del Trabajo" :modal="true">
            <Stepper v-model="activeStep">
                <StepList>
                    <Step value="1">Información</Step>
                    <Step value="2">Ubicación y Modalidad</Step>
                    <Step value="3">Fechas y Tipo</Step>
                </StepList>

                <StepPanels>
                    <StepPanel v-slot="{ activateCallback }" value="1">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="titulo" class="block font-bold mb-2">Título</label>
                                <InputText id="titulo" v-model.trim="product.titulo" required class="w-full" />
                                <small v-if="submitted && !product.titulo" class="text-red-500">El título es requerido.</small>
                            </div>
                            <div>
                                <label for="tipo" class="block font-bold mb-2">Tipo de oferta</label>
                                <Select v-model="product.tipo" :options="Tipo" option-label="tipo" option-value="id" class="w-full" placeholder="Selecciona el tipo de trabajo"/> 
                            </div>
                            <div>
                                <label class="block font-bold mb-2">Seleccionar empresa</label>
                                <Select v-model="product.empresa" :options="companys.empresas" option-label="Nombre" option-value="Id_Empresa" class="w-full" placeholder="Selecciona la empresa"/>
                            </div>
                            <div>
                                <label for="descripcion" class="block font-bold mb-2">Descripción</label>
                                <Textarea id="descripcion" v-model="product.descripcion" rows="3" class="w-full" />
                            </div>
                            <div>
                                <label for="requisitos" class="block font-bold mb-2">Requisitos</label>
                                <Textarea id="requisitos" v-model="product.requisitos" class="w-full" />
                            </div>
                        </div>
                        <div class="flex pt-6 justify-end">
                            <Button label="Siguiente" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
                        </div>
                    </StepPanel>
                    
                    <StepPanel v-slot="{ activateCallback }" value="2">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="ubicacion" class="block font-bold mb-2">Ubicación</label>
                                <InputText id="ubicacion" v-model="product.ubicacion" class="w-full" />
                            </div>
                            <div>
                                <label for="modalidad" class="block font-bold mb-2">Modalidad</label>
                                <Select v-model="product.modalidad" :options="modalidad" class="w-full" placeholder="Selecciona la modalidad" />
                            </div>
                            <div>
                                <label for="salario" class="block font-bold mb-2">Salario</label>
                                <InputNumber id="salario" v-model="product.salario" mode="currency" currency="USD" locale="en-US" class="w-full" />
                            </div>
                        </div>

                        <div class="flex pt-6 justify-between">
                            <Button label="Anterior" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                            <Button label="Siguiente" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
                        </div>
                    </StepPanel>

                    <StepPanel v-slot="{ activateCallback }" value="3">
                        <div class="flex flex-col gap-4">
                            <div>
                                <label for="fecha_inicio" class="block font-bold mb-2">Fecha de Inicio</label>
                                <DatePicker id="fecha_inicio" v-model="product.fecha_inicio" class="w-full" />
                            </div>
                            <div>
                                <label for="fecha_fin" class="block font-bold mb-2">Fecha de fin</label>
                                <DatePicker id="fecha_fin" v-model="product.fecha_fin" class="w-full" />
                            </div>
                        </div>
                        <div class="flex pt-6 justify-between flex-col items-center">
                            <label class="block font-bold mb-2">Imagen</label>
                            <FileUpload mode="basic" name="demo[]" accept="image/*" chooseLabel="Seleccionar Imagen" @select="onImageSelect" auto />
                            <div v-if="product.image" class="mt-2">
                                <img :src="product.image" alt="Vista previa" class="w-32 h-32 object-cover border rounded-md" />
                            </div>
                        </div>
                        <div class="flex pt-6 justify-between">
                            <Button label="Anterior" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                            <div>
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
