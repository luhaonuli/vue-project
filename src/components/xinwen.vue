<template>
  <div class="xinwen-page">
    <header class="xinwen-header">
      <h1>新闻页</h1>
      <p class="subtitle">组合式 API：列表、计算属性、路由 query 同步</p>
    </header>

    <div class="toolbar">
      <input
        v-model="keyword"
        type="search"
        class="search"
        placeholder="搜索标题或摘要…"
        aria-label="搜索新闻"
      />
      <div class="categories" role="tablist" aria-label="分类">
        <button
          v-for="cat in categories"
          :key="cat.value"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.value"
          class="cat-btn"
          :class="{ active: activeCategory === cat.value }"
          @click="setCategory(cat.value)"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>

    <p v-if="loading" class="status">加载中…</p>
    <p v-else-if="filteredNews.length === 0" class="status empty">没有匹配的新闻</p>

    <ul v-else class="news-list">
      <li v-for="item in filteredNews" :key="item.id" class="news-card">
        <span class="tag">{{ categoryLabel(item.category) }}</span>
        <h2>{{ item.title }}</h2>
        <p class="summary">{{ item.summary }}</p>
        <time :datetime="item.publishedAt">{{ formatDate(item.publishedAt) }}</time>
      </li>
    </ul>

    <p class="meta">当前分类 query：<code>{{ activeCategory }}</code> · 共 {{ filteredNews.length }} 条</p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

type NewsCategory = "all" | "tech" | "life";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: Exclude<NewsCategory, "all">;
  publishedAt: string;
}

const categories: { label: string; value: NewsCategory }[] = [
  { label: "全部", value: "all" },
  { label: "科技", value: "tech" },
  { label: "生活", value: "life" },
];

const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "Vue 3.5 组合式 API 实践笔记",
    summary: "用 ref、computed 和 watch 组织页面状态，让逻辑更集中。",
    category: "tech",
    publishedAt: "2026-03-28T08:00:00.000Z",
  },
  {
    id: "2",
    title: "Vite 8 开发体验速览",
    summary: "冷启动与 HMR 依旧很快，适合中小型前端项目。",
    category: "tech",
    publishedAt: "2026-03-25T10:30:00.000Z",
  },
  {
    id: "3",
    title: "周末城市漫步路线推荐",
    summary: "三条适合散步的路线，附带咖啡馆停靠点。",
    category: "life",
    publishedAt: "2026-03-20T06:15:00.000Z",
  },
  {
    id: "4",
    title: "家常便当：一周不重样",
    summary: "简单食材搭配，提前备菜更省时。",
    category: "life",
    publishedAt: "2026-03-18T12:00:00.000Z",
  },
];

const route = useRoute();
const router = useRouter();

const loading = ref(true);
const newsList = ref<NewsItem[]>([]);
const keyword = ref("");

function parseCategory(value: unknown): NewsCategory {
  if (value === "tech" || value === "life" || value === "all") return value;
  return "all";
}

const activeCategory = computed(() => parseCategory(route.query.category));

const filteredNews = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return newsList.value.filter((item) => {
    const matchCategory =
      activeCategory.value === "all" || item.category === activeCategory.value;
    const matchKeyword =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchCategory && matchKeyword;
  });
});

function categoryLabel(cat: NewsItem["category"]) {
  return cat === "tech" ? "科技" : "生活";
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

function setCategory(value: NewsCategory) {
  router.replace({
    name: "xinwen",
    query: value === "all" ? {} : { category: value },
  });
}

onMounted(() => {
  window.setTimeout(() => {
    newsList.value = mockNews;
    loading.value = false;
  }, 400);
});
</script>

<style scoped>
.xinwen-page {
  padding: 0.5rem 0 1.5rem;
}

.xinwen-header h1 {
  margin: 0;
  font-size: 1.5rem;
  color: #111827;
}

.subtitle {
  margin: 0.35rem 0 1.25rem;
  color: #6b7280;
  font-size: 0.9rem;
}

.toolbar {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.search {
  width: 100%;
  max-width: 28rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.95rem;
}

.search:focus {
  outline: 2px solid rgba(66, 184, 131, 0.35);
  border-color: #42b883;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cat-btn {
  padding: 0.35rem 0.9rem;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background: #fff;
  color: #4b5563;
  font-size: 0.85rem;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.cat-btn:hover {
  border-color: #42b883;
  color: #2c9e6f;
}

.cat-btn.active {
  background: rgba(66, 184, 131, 0.12);
  border-color: #42b883;
  color: #2c9e6f;
  font-weight: 600;
}

.status {
  color: #6b7280;
  font-size: 0.95rem;
}

.status.empty {
  padding: 2rem;
  text-align: center;
  background: #f9fafb;
  border-radius: 0.75rem;
}

.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.85rem;
}

.news-card {
  padding: 1rem 1.1rem;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.news-card h2 {
  margin: 0.4rem 0 0.35rem;
  font-size: 1.05rem;
  color: #111827;
}

.tag {
  display: inline-block;
  font-size: 0.75rem;
  padding: 0.15rem 0.5rem;
  border-radius: 0.35rem;
  background: rgba(96, 165, 250, 0.15);
  color: #2563eb;
}

.summary {
  margin: 0 0 0.5rem;
  color: #6b7280;
  font-size: 0.9rem;
  line-height: 1.55;
}

.news-card time {
  font-size: 0.8rem;
  color: #9ca3af;
}

.meta {
  margin-top: 1.25rem;
  font-size: 0.8rem;
  color: #9ca3af;
}

.meta code {
  padding: 0.1rem 0.35rem;
  background: #f3f4f6;
  border-radius: 0.25rem;
}
</style>
