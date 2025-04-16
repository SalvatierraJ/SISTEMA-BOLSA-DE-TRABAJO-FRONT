<template>
    <form id="profileUpdateForm" method="POST" class="mx-auto rounded-xl space-y-4 mt-5">
        <div class="mx-3">
            <!-- TITULO -->
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Información Personal</h2>

            <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Nombre -->
                <div class="p-1 md:mb-3">
                    <label for="name" class="label-estilo">Nombre</label>
                    <input type="text" name="name" id="name" placeholder="Lucía Alejandra"
                        class="input-estilo" />
                </div>
            <!-- Apellido -->
                <div class="p-1 md:mb-3">
                    <label for="apellidos" class="label-estilo">Apellidos</label>
                    <input type="text" name="apellidos" id="apellidos" placeholder="González Pérez"
                        class="input-estilo" />
                </div>
            </section>

            <!-- Carrera -->
            <div class="mb-3 p-1">
                <label for="carrera" class="label-estilo">Carrera</label>
                <input type="text" name="carrera" id="carrera" placeholder="Ingeniería en Sistemas Computacionales"
                    class="input-estilo" />
            </div>

            <!-- Ubicación -->
            <div class="mb-3 p-1">
                <label for="ubicacion" class="label-estilo">Ubicación</label>
                <input type="text" name="ubicacion" id="ubicacion" placeholder="México, Ciudad de México"
                    class="input-estilo" />
            </div>

            <!-- Teléfono -->
            <div class="mb-3 p-1">
                <label for="telefono" class="label-estilo">Teléfono</label>
                <input type="text" name="telefono" id="telefono" placeholder="55 1234 5678"
                    class="input-estilo" />
            </div>

            <!-- Correo --> 
            <div class="mb-3 p-1">
                <label for="correo" class="label-estilo">Correo electrónico</label>
                <input type="email" name="correo" id="correo" placeholder="ejemplo@gmail.com"
                    class="input-estilo" />
            </div>

            <!-- Género -->
            <div class="mb-3 p-1">
                <label for="genero" class="label-estilo">Género</label>
                <input type="text" name="genero" id="genero" placeholder="Femenino"
                    class="input-estilo" />
            </div>

            <!-- Botón enviar -->
            <div class="pt-4 text-center">
                <button type="submit"
                    class="bg-[#cf152d] hover:bg-[#cf152d] text-white font-semibold py-2 px-4 rounded-lg transition">
                    Guardar Cambios
                </button>
            </div>
        </div>
    </form>
</template>

<style scoped>
.input-estilo {
  width: 100%;
  border: 1px solid #d1d5db; 
  border-radius: 0.5rem; 
  padding: 0.5rem 1rem; 
  outline: none;
  transition: box-shadow 0.2s ease-in-out;
}

.input-estilo:focus {
  box-shadow: 0 0 0 2px #60a5fa; 
}

.label-estilo {
  display: block;                 
  font-size: 0.875rem;            
  font-weight: 500;               
  color: #374151;                 
  margin-bottom: 0.5rem;         
}
</style>