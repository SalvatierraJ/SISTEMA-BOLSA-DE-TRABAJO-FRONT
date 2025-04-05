<!-- src/pages/home/C_LatestInternships.vue -->
 <!-- Ultimas pasantías visualizadas en el home -->
 <template>
  <div class="my-8">
    <h2 class="text-2xl font-bold text-center mb-4">Últimas Pasantías</h2>
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <C_InternshipCard v-for="internship in latestInternships" :key="internship.id" :internship="internship" />
    </div>
    <div class="text-center mt-4">
      <router-link to="/internships" class="text-blue-500 hover:text-blue-700">Todas las pasantías &gt;&gt;&gt;</router-link>
    </div>
  </div>
</template>

<script>
import InternshipCard from '@/components/user/UI/InternshipCard.vue'; //C_InternshipCard.vue
export default {
  name: 'LatestInternships',
  components: {
    InternshipCard
  },
  data() {
    return {
      internships: [],
      latestInternships: []
    }
  },
  mounted() {
    fetch('/data.json') // Ruta al archivo JSON en la carpeta public
      .then(response => response.json())
      .then(data => {
        this.internships = data.Internship;
        this.latestInternships = this.getLatestInternships();
      })
      .catch(error => {
        console.error('Error al cargar las pasantías:', error);
      });
  },
  methods: {
    getLatestInternships() {
      return this.internships
        .sort((a, b) => new Date(b.descriptionDate.split(': ')[1]) - new Date(a.descriptionDate.split(': ')[1]))
        .slice(0, 5);
    }
  }
}
</script>

<style scoped>
/* Estilos adicionales si los necesitas */
</style>