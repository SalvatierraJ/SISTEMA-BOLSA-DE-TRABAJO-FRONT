<template>
  <div>
    <Header />
    <Navbar />
    <div class="bg-gray-100 w-full min-h-screen flex flex-col items-center">
      <InternshipsHeroSection />
      <div class="mb-5 w-full max-w-6xl px-4">
        <div>
          <p class="text-left mb-4 mt-4 px-4 text-lg font-normal">
            Existen 20 pasantías disponibles:
          </p>
          <div
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            <InternshipCard
              v-for="internship in displayedInternships"
              :key="internship.id"
              :internship="internship"
              class="animate-fadeIn"
            />
          </div>
        </div>
        <div v-if="loading" class="flex justify-center mt-5 overflow-hidden">
          <div
            class="spinner border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin"
          ></div>
        </div>
      </div>
    </div>
    <Footer />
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
import Header from "../common/C_Header.vue";
import Navbar from "../common/C_Navbar.vue";
import Footer from "../common/C_Footer.vue";
import InternshipsHeroSection from "./C_InternshipsHeroSection.vue";
import InternshipCard from "@/components/users/UI/InternshipCard.vue";

export default {
  name: "Internships",
  components: {
    Header,
    Navbar,
    Footer,
    InternshipsHeroSection,
    InternshipCard,
  },
  // ... rest of the existing code remains the same
};
</script>

<style scoped>
.spinner {
  @apply border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin;
}

.scroll-to-top {
  @apply fixed bottom-5 right-5 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300;
}

p {
  @apply text-left mb-4 mt-4 px-4 text-lg font-normal;
  font-weight: normal;
}
</style>
