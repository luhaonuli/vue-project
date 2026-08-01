<template>
  <div class="test-page">
    <h1>测试页</h1>
    <p><strong>ID：</strong>{{ id ?? "未传入" }}</p>
    <p><strong>Title：</strong>{{ title ?? "未传入" }}</p>
    <button @click="goToXinwen">进入新闻子页</button>
    <!-- <router-link class="child-link" :to="{ name: 'xinwen', query: { category: 'tech' } }">
      进入新闻子页 →
    </router-link> -->
    <router-view class="child-view" />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'; 
const router = useRouter(); 
let props = defineProps<{
  id?: string;  
  title?: string;
}>();   
function goToXinwen() {   
  router.push({ name: 'xinwen', query: { category: 'tech' } });
}
console.log(props.id, props.title);
</script>

<style scoped>
.test-page {
  padding: 2rem;
}

.test-page h1 {
  margin-bottom: 1rem;
}

.test-page p {
  margin: 0.5rem 0;
  font-size: 1.1rem;
}

.child-link {
  display: inline-block;
  margin-top: 1rem;
  color: #42b883;
  font-weight: 600;
  text-decoration: none;
}

.child-link:hover {
  text-decoration: underline;
}

.child-view {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px dashed #e5e7eb;
}
</style>
