<script setup>
import { ProductService } from '@/services/ProductService';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref, nextTick  } from 'vue';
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
import jobs from "@/services/jobs";
onMounted(() => {
    ProductService.getJobs().then((data) => (products.value = data));
    console.log(jobs.getAll()?.data);
});

const toast = useToast();
const dt = ref();
const products = ref();
const productDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const product = ref({});
const selectedProducts = ref();
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const submitted = ref(false);

function formatCurrency(value) {
    if (value) return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    return;
}

function openNew() {
    product.value = {};
    submitted.value = false;
    productDialog.value = true;
    activeStep.value = '1';
    nextTick(() => {
        activeStep.value = '1';
    });
}

function hideDialog() {
    productDialog.value = false;
    submitted.value = false;
}

function saveProduct() {
    submitted.value = true;

    if (product?.value.titulo?.trim()) {
        if (product.value.id) {
            product.value.inventoryStatus = product.value.inventoryStatus.value ? product.value.inventoryStatus.value : product.value.inventoryStatus;
            products.value[findIndexById(product.value.id)] = product.value;
            toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
        } else {
            product.value.id = createId();
            product.value.code = createId();
            product.value.image = 'product-placeholder.svg';
            product.value.inventoryStatus = product.value.inventoryStatus ? product.value.inventoryStatus.value : 'INSTOCK';
            products.value.push(product.value);
            toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
        }

        productDialog.value = false;
        product.value = {};
    }
}
function editProduct(prod) {
    product.value = { ...prod };
    productDialog.value = true;
    activeStep.value = '1';
    nextTick(() => {
        activeStep.value = '1';
    });
}

function confirmDeleteProduct(prod) {
    product.value = prod;
    deleteProductDialog.value = true;
}

function deleteProduct() {
    products.value = products.value.filter((val) => val.id !== product.value.id);
    deleteProductDialog.value = false;
    product.value = {};
    toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

function findIndexById(id) {
    let index = -1;
    for (let i = 0; i < products.value.length; i++) {
        if (products.value[i].id === id) {
            index = i;
            break;
        }
    }

    return index;
}

function createId() {
    let id = '';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (var i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}


function confirmDeleteSelected() {
    deleteProductsDialog.value = true;
}

function deleteSelectedProducts() {
    products.value = products.value.filter((val) => !selectedProducts.value.includes(val));
    deleteProductsDialog.value = false;
    selectedProducts.value = null;
    toast.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
}
function onImageSelect(event) {
    const file = event.files[0];
    const reader = new FileReader();
    reader.onload = () => {
        product.value.image = reader.result;
    };
    reader.readAsDataURL(file);
}

const activeStep = ref('1');
</script>

<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected"
                        :disabled="!selectedProducts || !selectedProducts.length" />
                </template>
            </Toolbar>

            <DataTable ref="dt" v-model:selection="selectedProducts" :value="products" dataKey="id" :paginator="true"
                :rows="10" :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products">
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Manage Products</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>
                <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                <Column field="id" header="Id" sortable style="min-width: 8rem"></Column>
                <Column field="code" header="Código" sortable style="min-width: 12rem"></Column>
                <Column field="titulo" header="Título" sortable style="min-width: 20rem"></Column>
                <Column header="Image">
                    <template #body="slotProps">
                        <img :src="`https://primefaces.org/cdn/primevue/images/product/${slotProps.data.image}`" :alt="slotProps.data.image" class="rounded" style="width: 64px" />
                    </template>
                </Column>
                <Column field="ubicacion" header="Ubicación" sortable style="min-width: 15rem"></Column>
                <Column field="salario" header="Salario" sortable style="min-width: 10rem">
                    <template #body="slotProps">
                        {{ formatCurrency(slotProps.data.salario) }}
                    </template>
                </Column>
                <Column field="categoria" header="Categoría" sortable style="min-width: 12rem"></Column>
                <Column field="modalidad" header="Modalidad" sortable style="min-width: 15rem"></Column>
                <Column field="fecha_inicio" header="Fecha Inicio" sortable style="min-width: 12rem"></Column>
                <Column field="tipo" header="Tipo" sortable style="min-width: 12rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2"
                            @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger"
                            @click="confirmDeleteProduct(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>


        <Dialog v-model:visible="productDialog" :style="{ width: '600px' }" header="Detalles del Trabajo" :modal="true">
            <Stepper v-model="activeStep" >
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
                                <InputText id="titulo" v-model.trim="product.titulo" required autofocus
                                    :invalid="submitted && !product.titulo" class="w-full" />
                                <small v-if="submitted && !product.titulo" class="text-red-500">El título es
                                    requerido.</small>
                            </div>
                            <div>
                                <label for="descripcion" class="block font-bold mb-2">Descripción</label>
                                <Textarea id="descripcion" v-model="product.descripcion" rows="3" class="w-full" />
                            </div>
                            <div>
                                <label for="categoria" class="block font-bold mb-2">Categoría</label>
                                <InputText id="categoria" v-model="product.categoria" class="w-full" />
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
                                <label for="ubicacion" class="block font-bold mb-2">Ubicación</label>
                                <InputText id="ubicacion" v-model="product.ubicacion" class="w-full" />
                            </div>
                            <div>
                                <label for="modalidad" class="block font-bold mb-2">Modalidad</label>
                                <InputText id="modalidad" v-model="product.modalidad" class="w-full" />
                            </div>
                            <div>
                                <label for="salario" class="block font-bold mb-2">Salario</label>
                                <InputNumber id="salario" v-model="product.salario" mode="currency" currency="USD"
                                    locale="en-US" class="w-full" />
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
                                <label for="fecha_inicio" class="block font-bold mb-2">Fecha de Inicio</label>
                                <DatePicker id="fecha_inicio" v-model="product.fecha_inicio" class="w-full" />
                            </div>
                            <div>
                                <label for="fecha_fin" class="block font-bold mb-2">Fecha de fin</label>
                                <DatePicker id="fecha_fin" v-model="product.fecha_inicio" class="w-full" />
                            </div>
                            <div>
                                <label for="tipo" class="block font-bold mb-2">Tipo</label>
                                <InputText id="tipo" v-model="product.tipo" class="w-full" />
                            </div>
                        </div>
                        <div class="flex pt-6 justify-between">
                            <label class="block font-bold mb-2">Imagen</label>
                            <FileUpload mode="basic" name="demo[]" accept="image/*" chooseLabel="Seleccionar Imagen"
                                @select="onImageSelect" auto />
                            <div v-if="product.image" class="mt-2">
                                <img :src="product.image" alt="Vista previa"
                                    class="w-32 h-32 object-cover border rounded-md" />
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




        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product">Are you sure you want to delete <b>{{ product.name }}</b>?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product">Are you sure you want to delete the selected products?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
                <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" />
            </template>
        </Dialog>
    </div>
</template>
