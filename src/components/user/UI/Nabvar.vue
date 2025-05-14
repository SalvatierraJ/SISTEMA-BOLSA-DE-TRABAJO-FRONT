<template>
  <nav class="bg-white shadow-md md:px-10">
    <div class="container mx-auto px-3 py-4 flex justify-between items-center">
      <section class="flex items-center space-x-2">
        <img src="@/assets/svg/Logo2.svg" alt="logo" class="h-10 w-10 p-0 m-0">
        <router-link to="/" class="text-2xl font-bold text-red-600">Bolsa de Trabajo</router-link>
      </section>

      <!-- Botón del menú móvil -->
      <div class="md:hidden">
        <button @click="toggleMenu" class="text-black focus:outline-none">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>

      <!-- Links del menú principal (escritorio) -->
      <div class="hidden md:flex items-center space-x-4">
        <div class="relative px-4">
          <router-link to="/" class="text-gray-700 hover:text-[#cf152d]" :class="{ ' text-[#cf152d] font-semibold': $route.path === '/' }">
            Inicio
          </router-link>
          <span v-if="$route.path === '/'" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <div class="relative px-4" v-if="isLog">
          <router-link to="/internships" class="text-gray-700 hover:text-[#cf152d]" :class="{ 'text-[#cf152d] font-semibold': $route.path === '/internships' }">
            Pasantías
          </router-link>
          <span v-if="$route.path.startsWith('/internships')" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <div class="relative px-4" v-if="isLog">
          <router-link to="/jobs" class="text-gray-700 hover:text-[#cf152d]" :class="{ 'text-[#cf152d] font-semibold': $route.path === '/jobs' }">
            Trabajos
          </router-link>
          <span v-if="$route.path.startsWith('/jobs')" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <div class="relative px-4" v-if="isLog">
          <router-link to="/companies" class="text-gray-700 hover:text-[#cf152d]" :class="{ 'text-[#cf152d] font-semibold': $route.path === '/companies' }">
            Empresas
          </router-link>
          <span v-if="$route.path.startsWith('/companies')" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <div class="relative px-4" v-if="isLog">
          <router-link to="/Profile" class="text-gray-700 hover:text-[#cf152d]" :class="{ 'text-[#cf152d] font-semibold': $route.path === '/Profile' }">
            Perfil
          </router-link>
          <span v-if="$route.path === '/Profile'" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <div class="relative px-4" v-if="isLog">
          <router-link to="/curriculum" class="text-gray-700 hover:text-[#cf152d]" :class="{ 'text-[#cf152d] font-semibold': $route.path === '/curriculum' }">
            Curriculum
          </router-link>
          <span v-if="$route.path === '/curriculum'" class="absolute top-7 left-3 right-3 h-[3px] bg-[#cf152d] rounded-full"></span>
        </div>

        <a href="#" class="bg-[#cf152d] text-white px-4 py-2 rounded-lg hover:bg-[#cf152d] transition" @click="toggleLogin" ref="loginButton">{{buttonLogin}}</a>
      </div>
    </div>

    <!-- Login flotante -->
    <div class="flex justify-end">
      <transition name="fade">
        <Login
          :isLog="isLog"
          @update:buttonLogin="buttonLogin = $event"
          @update:isLog="isLog = $event"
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
          <router-link to="/" class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100" @click="toggleMenu">
            <span class="text-lg">Inicio</span>
          </router-link>
          <router-link to="/internships" class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100" @click="toggleMenu" v-if="isLog">
            <span class="text-lg">Pasantías</span>
          </router-link>
          <router-link to="/jobs" class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100" @click="toggleMenu" v-if="isLog">
            <span class="text-lg">Trabajos</span>
          </router-link>
          <router-link to="/companies" class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100" @click="toggleMenu" v-if="isLog">
            <span class="text-lg">Empresas</span>
          </router-link>
          <router-link to="/Profile" class="flex items-center px-6 py-4 text-gray-700 hover:bg-gray-50 hover:text-blue-600 border-b border-gray-100" @click="toggleMenu" v-if="isLog">
            <span class="text-lg">Perfil</span>
          </router-link>
          <div class="p-4">
            <a href="#" class="block w-full text-center bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 text-lg font-medium transition-colors duration-200" @click.prevent="mobileLoginClick">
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
import { useRouter } from 'vue-router';

export default {
  name: 'Navbar',
  components: { Login },
  data() {
    return {
      isMenuOpen: false,
      isLogin: false,
      isLog: false,
      buttonLogin: 'Login',
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    },
    change() {
      if (localStorage.getItem('token') !== null) {
        this.isLog = true;
        this.buttonLogin = 'Log out';
      } else {
        this.isLog = false;
        this.buttonLogin = 'Login';
      }
    },
    toggleLogin() {
      this.isLogin = !this.isLogin;
      if (localStorage.getItem('token') !== null) {
        localStorage.removeItem('token');
        localStorage.removeItem('rol');
        this.$router.push('/');
        this.isLog = false;
        this.buttonLogin = 'Login';
        this.auth.logout();
      }
    },
    mobileLoginClick() {
      this.toggleMenu();
      setTimeout(() => this.toggleLogin(), 300);
    },
    handleClickOutside(event) {
      if (!this.isLogin) return;
      const loginComponent = this.$refs.login?.$el;
      const loginButton = this.$refs.loginButton;
      if (loginComponent && !loginComponent.contains(event.target) && !loginButton.contains(event.target)) {
        this.isLogin = false;
      }
    },
  },
  mounted() {
    const auth = useAuthStore();
    const router = useRouter();
    document.addEventListener('click', this.handleClickOutside);
    document.addEventListener('storage', this.change);
    if (localStorage.getItem('token') !== null) {
      this.isLog = true;
      this.buttonLogin = 'Log out';
    } else {
      this.isLog = false;
      this.buttonLogin = 'Login';
    }
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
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
