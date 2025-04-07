<template>
  <section class="w-full h-screen relative overflow-hidden">
    <div class="absolute inset-0">
      <iframe
        :src="video.url"
        title="Video Principal"
        frameborder="0"
        allow="autoplay; loop; encrypted-media; picture-in-picture"
        allowfullscreen
        class="w-full h-full object-cover"
      ></iframe>
    </div>

    <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-8 bg-black bg-opacity-50">
      <h2 class="text-4xl font-extrabold mb-4">{{ video.title }}</h2>
      <p class="text-lg">{{ video.description }}</p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'VideoSection',
  props: {
    video: {
      type: Object,
      required: true,
      default: () => ({
        url: '',
        title: '',
        description: ''
      })
    }
  }
};
</script>