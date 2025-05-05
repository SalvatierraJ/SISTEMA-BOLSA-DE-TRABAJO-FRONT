import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./style.css";
import Aura from "@primeuix/themes/aura";
import PrimeVue from "primevue/config";
import ConfirmationService from "primevue/confirmationservice";
import ToastService from "primevue/toastservice";
import StyleClass from "primevue/styleclass";

router.afterEach((to) => {
  const body = document.body;

  if (to.meta.layout === "admin") {
    body.classList.add("admin");
  } else {
    body.classList.remove("admin");
  }
});
const app = createApp(App);
app.use(router);
app.use(ConfirmationService);

app.use(createPinia());
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: ".app-dark",
    },
  },
});
app.directive("styleclass", StyleClass);
app.use(ToastService);
app.use(ConfirmationService);
app.mount("#app");
