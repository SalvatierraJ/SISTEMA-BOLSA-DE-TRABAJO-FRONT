<template>
    <section class=" mx-auto px-6 py-8">
        <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">🔍 Filtros de Búsqueda</h3>
        <div class="grid md:grid-cols-3 gap-3 bg-white p-6 rounded-lg shadow-lg">
            <!-- Filtro por Nombre -->
            <div>
                <label class="block text-gray-700 font-semibold mb-2">Buscar por Nombre:</label>
                <input type="text" id="searchName" class="w-full p-2 border rounded-lg"
                    placeholder="Ej: Tigo, Banco XYZ...">
            </div>
            <!-- Filtro por Sector -->
            <div>
                <label class="block text-gray-700 font-semibold mb-2">Filtrar por Sector:</label>
                <select id="sectorFilter" class="w-full p-2 border rounded-lg">
                    <option value="">Todos</option>
                    <option value="Tecnología">Tecnología</option>
                    <option value="Finanzas">Finanzas</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Salud">Salud</option>
                    <option value="Industria">Industria</option>
                </select>
            </div>

            <!-- Filtro por Cantidad de Pasantías -->
            <div>
                <label class="block text-gray-700 font-semibold mb-2">Cantidad de Pasantías:</label>
                <input type="number" id="internshipFilter" class="w-full p-2 border rounded-lg" min="1"
                    placeholder="Ej: 5, 10, 15...">
            </div>
        </div>
    </section>
</template>

<script>
export default {
    data() {
        return {
            filters: {
                name: '',
                sector: '',
                quantity: null
            }
        };
    },
    methods: {
        applyFilters() {
            console.log("Aplicando filtros:", this.filters);
        }
    }
};
</script>

<style scoped>
.search-bar {
    @apply: w-full max-w-4xl mt-3 grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-4 rounded-md shadow-md
}
</style>
