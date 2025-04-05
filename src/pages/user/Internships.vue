<template>
  <div>
    <NavbarC />
    <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
      <HeroSection 
        title="Pasantías Disponibles"
        description="Explora las oportunidades de pasantías con empresas líderes y desarrolla tus habilidades profesionales."
        bannerType="custom"
        bannerImage="@/assets/banners/pasantia-banner.jpg"
      />
      <div class="mb-5 w-full max-w-6xl px-4">
        <div>
          <p class="text-left mb-4 mt-4 px-4 text-lg font-normal">
            Existen 20 pasantías disponibles:
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <InternshipCard
              v-for="internship in displayedInternships"
              :key="internship.id"
              :internship="internship"
              class="animate-fadeIn"
            />
          </div>
        </div>
        <div v-if="loading" class="flex justify-center mt-5 overflow-hidden">
          <div class="spinner border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin"></div>
        </div>
      </div>
    </div>
    <FooterC />
    <button
      v-show="showScrollTopButton"
      @click="scrollToTop"
      class="scroll-to-top"
    >
      ↑
    </button>
  </div>
</template>

<script>
import NavbarC from "@/components/user/UI/Nabvar.vue";
import FooterC from "@/components/user/UI/Footer.vue";
import HeroSection from "@/components/user/UI/HeroSection.vue";
import InternshipCard from "@/components/user/UI/InternshipCard.vue";

export default {
  name: "Internships",
  components: {
    NavbarC,
    FooterC,
    HeroSection,
    InternshipCard
  },
  data() {
    return {
      allInternships: [],
      displayedInternships: [],
      itemsPerPage: 10,
      currentPage: 1,
      loading: false,
      showScrollTopButton: false,
    };
  },
  mounted() {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        this.allInternships = data.Internship.slice(0, 20); // Limitar a 20 pasantías
        this.loadMoreItems();
      })
      .catch((error) => {
        console.error("Error al cargar las pasantías:", error);
      });
    window.addEventListener("scroll", this.onScroll);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.onScroll);
  },
  methods: {
    onScroll() {
      const bottomOfPage =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (bottomOfPage && !this.loading) {
        this.loadMoreItems();
      }

      this.showScrollTopButton = window.scrollY > 300;
    },
    loadMoreItems() {
      this.loading = true;
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      const nextItems = this.allInternships.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );

      if (nextItems.length > 0) {
        setTimeout(() => {
          this.displayedInternships = [
            ...this.displayedInternships,
            ...nextItems,
          ];
          this.currentPage++;
          this.loading = false;
        }, 100); // Retardo de 100 ms
      } else {
        this.loading = false;
      }
    },

    scrollToTop() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  },
};
</script>

<style scoped>

</style>
