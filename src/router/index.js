import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue";
import ProjectArticle from "@/pages/ProjectArticle.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home },
    { path: "/projects/:slug", component: ProjectArticle },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0 };
  },
});

export default router;
