import { createRouter, createWebHistory } from "vue-router";
import Home from "@/components/Home.vue";
import Test from "@/components/test.vue";
import Xinwen from "@/components/xinwen.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "home",
      path: "/",
      component: Home,
    },
    {
      name: "test",
      path: "/test",
      component: Test,
      props: (route) => ({
        id: typeof route.query.id === "string" ? route.query.id : undefined,
        title: typeof route.query.title === "string" ? route.query.title : undefined,
      }),
      children: [
        {
          name: "xinwen",
          path: "xinwen",
          component: Xinwen,
        },
      ],
    },
  ],
})

export default router;
