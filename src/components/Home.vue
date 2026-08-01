<template>
  <div class="home">
    <section class="hero">
      <span class="hero-badge">✨ Vue 3 + Vite + TypeScript</span>
      <h1 class="hero-title">欢迎来到首页</h1>
      <p class="hero-desc">一个简洁清爽的 Vue 3 项目，基于 Vite 构建，开箱即用。</p>
      <router-link
        class="btn btn-primary"
        :to="{ path: '/test', query: { id: '123', title: '你好' } }"
      >
        去看看测试页 →
      </router-link>
    </section>

    <section class="features">
      <article v-for="item in features" :key="item.title" class="feature-card">
        <div class="feature-icon">{{ item.icon }}</div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
const features = [
  {
    icon: "⚡",
    title: "快速启动",
    desc: "基于 Vite 的开发服务器，毫秒级热更新，开发体验流畅。",
  },
  {
    icon: "🧩",
    title: "组件化",
    desc: "使用 Vue 3 组合式 API 组织代码，逻辑清晰、易于维护。",
  },
  {
    icon: "🎨",
    title: "优雅样式",
    desc: "清爽的界面与现代化的视觉细节，开箱即用。",
  },
];
</script>

<style scoped>
.home {
  display: grid;
  gap: 2.5rem;
}

.hero {
  text-align: center;
  padding: 3.5rem 1.5rem;
  border-radius: 1.25rem;
  background:
    radial-gradient(circle at 20% 20%, rgba(66, 184, 131, 0.18), transparent 45%),
    radial-gradient(circle at 80% 80%, rgba(96, 165, 250, 0.14), transparent 45%),
    #ffffff;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
}

.hero-badge {
  display: inline-block;
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  background: rgba(66, 184, 131, 0.12);
  color: #2c9e6f;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.hero-title {
  margin-top: 1.1rem;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.2;
  color: #111827;
}

.hero-desc {
  margin: 0.9rem auto 1.8rem;
  max-width: 34rem;
  color: #6b7280;
  font-size: 1.05rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}

.feature-card {
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 1rem;
  border: 1px solid rgba(229, 231, 235, 0.8);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.09);
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.8rem;
  background: rgba(66, 184, 131, 0.12);
  font-size: 1.4rem;
}

.feature-card h3 {
  margin-top: 0.9rem;
  font-size: 1.05rem;
  color: #111827;
}

.feature-card p {
  margin-top: 0.4rem;
  font-size: 0.9rem;
  color: #6b7280;
  line-height: 1.7;
}
</style>
