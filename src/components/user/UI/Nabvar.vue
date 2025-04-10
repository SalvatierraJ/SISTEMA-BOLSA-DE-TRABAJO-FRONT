<template>
    <nav class="bg-white shadow-md md:px-10">
      <div class="container mx-auto px-3 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-blue-600">🎓 Pasantías UTEPSA</h1>
  
        <!-- Botón del menú móvil -->
        <div class="md:hidden">
          <button @click="toggleMenu" class="text-black focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
  
        <!-- Links del menú principal -->
        <div class="hidden md:flex items-center space-x-4">
          <router-link to="/" class="text-gray-700 hover:text-blue-600 px-4">Inicio</router-link>
          <router-link to="/internships" class="text-gray-700 hover:text-blue-600 px-4" v-if="isLoggedIn">Pasantías</router-link>
          <router-link to="/companies" class="text-gray-700 hover:text-blue-600 px-4" v-if="isLoggedIn">Empresas</router-link>
          <router-link   to="/admin"  v-if="isAdmin"
  class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-white">
  <span class="text-lg">admin</span>
</router-link>
          <router-link to="/Profile" class="text-gray-700 hover:text-blue-600 px-4" v-if="isLoggedIn">Perfil</router-link>
          <!-- <router-link to="/faq" class="text-gray-700 hover:text-blue-600 px-4">FAQ</router-link> -->
          <a href="#" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" @click="toggleLogin" ref="loginButton" >{{ contentButton }}</a>
        </div>
      </div>
  
      <!-- Mostrar el componente de Login con una transición -->
      <div class="flex justify-end">
        <transition name="fade">
          <Login 
            v-show="isLogin" 
            class="absolute z-10 flex mt-0.5 px-10 bg-white shadow-2xl
                   md:right-0 
                   max-md:absolute max-md:top-1/3 max-md:left-1/2 max-md:-translate-x-1/2 max-md:-translate-y-1/2 max-md:mx-1" 
            ref="login" 
          />
        </transition>
      </div>
  
      <!-- Menú desplegable para móviles -->
      <transition name="slide-down">
        <div v-if="isMenuOpen" class="md:hidden absolute top-[60px] left-0 w-full z-50 bg-white shadow-lg">
          <div class="flex flex-col">
            <router-link 
              to="/" 
              class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100"
              @click="toggleMenu"
            >
              <span class="text-lg">Inicio</span>
            </router-link>
            <router-link 
              to="/internships" 
              class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100"
              @click="toggleMenu"
            >
              <span class="text-lg">Pasantías</span>
            </router-link>
            <router-link 
              to="/companies" 
              class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100"
              @click="toggleMenu"
            >
              <span class="text-lg">Empresas</span>
            </router-link>
            <router-link 
              to="/Profile" 
              class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100"
              @click="toggleMenu"
            >
              <span class="text-lg">Perfil</span>
            </router-link>

            <router-link   to="/admin"  v-if="isAdmin"
  class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100">
  <span class="text-lg">admin</span>
</router-link>

            <!-- <router-link 
              to="/faq" 
              class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100"
              @click="toggleMenu"
            >
              <span class="text-lg">FAQ</span>
            </router-link> -->
            <div class="p-4">
              <a 
                href="#" 
                class="block w-full text-center bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 text-lg font-medium transition-colors duration-200"
                @click.prevent="mobileLoginClick"
              >
                Login
              </a>
            </div>
          </div>
        </div>
      </transition>
    </nav>
  </template>
  
  <script>
  import Login from "@/components/user/UI/Login_flotante.vue";
  import { useAuthStore } from "@/stores/auth";

  export default {
    name: 'Navbar',
    components: {
      Login
    },
    data() {
      return {
        isMenuOpen: false,
        isLogin: false,
        isLoggedIn: false, 
        contentButton: "Login",
        isAdmin : false, // nueva variable
        // nueva variable
      };
    },
    methods: {
      toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
      },
      toggleLogin() {
        if (this.contentButton === "Login") {

        this.isLogin = !this.isLogin; 
      
      } 
        else { 
          localStorage.removeItem('token'); // Elimina el token del localStorage

          this.auth.logout();

          this.isLoggedIn = false; // Cambia el estado de isLoggedIn
          this.isLogin = false; // Cierra el modal de login
          this.contentButton = "Login";
          if (localStorage.getItem('rol') == "admin") {
          this.isAdmin = !this.isAdmin; } 
          $this.$router.push('/'); // Redirige a la página de inicio
        }
      },
      mobileLoginClick() {
        this.toggleMenu();
        setTimeout(() => {
          this.toggleLogin();
        }, 300); // Espera a que termine la animación del menú
      },
      // Añadimos la implementación de handleClickOutside
      handleClickOutside(event) {
        if (!this.isLogin) return; // Si el login no está visible, no hacemos nada
        
        const loginComponent = this.$refs.login?.$el;
        const loginButton = this.$refs.loginButton;
        
        if (loginComponent && 
            !loginComponent.contains(event.target) && 
            !loginButton.contains(event.target)) {
          this.isLogin = false;
        }
      }, 
      finOutToken() { 
      const token = localStorage.getItem('token');
      this.isLogin = !this.isLogin;
      const rol = localStorage.getItem('rol');
        if (rol == "admin") {
          this.isAdmin = true;
        } else {
          this.isAdmin = false;
        }
      if (token) {
        this.isLoggedIn = true;
        this.contentButton = "log out";
      } else {
        this.isLoggedIn = false;
        this.contentButton = "Login";
      }
    }
    },
    mounted() {
       this.auth = useAuthStore();
      document.addEventListener('click', this.handleClickOutside);
      window.addEventListener('storage', this.finOutToken); // Detecta cambios externos
      this.finOutToken();
    },
    beforeUnmount() { 
      document.removeEventListener('click', this.handleClickOutside);
      window.removeEventListener('storage', this.finOutToken);
    }
  };
  </script>
  
  <style scoped>
  .slide-down-enter-active,
  .slide-down-leave-active {
    transition: all 0.3s ease-out;
  }
  
  .slide-down-enter-from,
  .slide-down-leave-to {
    transform: translateY(-20px);
    opacity: 0;
  }
  
  .slide-down-enter-to,
  .slide-down-leave-from {
    transform: translateY(0);
    opacity: 1;
  }
  
  .fade-enter-active, 
  .fade-leave-active {
    transition: opacity 0.5s;
  }
  
  .fade-enter, 
  .fade-leave-to {
    opacity: 0;
  }
  </style>
  