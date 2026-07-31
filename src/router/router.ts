import { createRouter, createWebHistory } from "vue-router";
import Home from "@/components/Home.vue";
import Test from "@/components/test.vue";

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
        },
    ],
})

export default router;
