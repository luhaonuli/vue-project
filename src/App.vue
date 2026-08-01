<template>
  <div class="page">
    <header class="topbar">
      <div class="topbar-inner">
        <router-link
          class="brand"
          :to="{ path: '/', query: { id: '1', title: '首页' } }"
        >
          <span class="brand-dot"></span>
          <span class="brand-name">Vue 项目</span>
        </router-link>
        <nav class="tabNav">
          <router-link
            v-for="value in navArr"
            :key="value.name"
            :to="value.to"
            :class="{ 'nav-active': route.name === value.routerName }"
          >{{ value.name }}</router-link>
        </nav>
      </div>
    </header>
    <main class="content">
      <router-view></router-view>
    </main>
    <footer class="footer">Vue 3 · Vite · 保持热爱</footer>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const navArr = reactive([
  {
    name: "首页",
    routerName: "home",
    to: { path: "/", query: { id: "1", title: "首页" } },
  },
  {
    name: "测试",
    routerName: "test",
    to: { path: "/test", query: { id: "2", title: "测试" } },
  },
]);
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(229, 231, 235, 0.8);
}

.topbar-inner {
  max-width: 1024px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-weight: 700;
  font-size: 1.1rem;
  color: #111827;
}

.brand-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #42b883, #2c9e6f);
  box-shadow: 0 0 0 4px rgba(66, 184, 131, 0.15);
}

.tabNav {
  display: flex;
  gap: 0.25rem;
  padding: 0.25rem;
  background: #f3f4f6;
  border-radius: 9999px;
}

.tabNav a {
  text-decoration: none;
  color: #4b5563;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.45rem 1.1rem;
  border-radius: 9999px;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.tabNav a:hover {
  color: #1f2937;
}

.tabNav a.nav-active {
  background-color: #ffffff;
  color: #42b883;
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.content {
  flex: 1;
  width: 100%;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 1.5rem;
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
}

.footer {
  padding: 1.5rem;
  text-align: center;
  color: #9ca3af;
  font-size: 0.8rem;
}
</style>
