<template>
    <button v-show="showScrollTopButton" @click="scrollToTop" class="scroll-to-top">
        ↑
    </button>

</template>
<script>
export default {
    name: "ToTop",
    methods: {
        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }
}
</script>