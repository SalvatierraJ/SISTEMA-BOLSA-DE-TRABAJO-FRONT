<template>
  <div>
    <InternshipCard v-for="internship in internships" :key="internship.id" :internship="internship" />
    
  </div>
</template>

<script>
import InternshipCard from '@/components/user/UI/InternshipCard.vue';
import FooterC from '@/components/user/UI/Footer.vue';

export default {
  components: {
    InternshipCard,
    FooterC,
  },
  data() {
    return {
      internships: [],
    };
  },
  mounted() {
    fetch('/data.json')
      .then((response) => response.json())
      .then((data) => {
        this.internships = data.Internship;
        console.log(this.internships);
        console.log('Exito');
      })
      .catch((error) => {
        console.error('Error al cargar las pasantías:', error);
      });
  },
};
</script>