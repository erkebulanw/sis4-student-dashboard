<script setup>
import { ref, onMounted } from 'vue'
import { getAnnouncements } from '../api/hub'

const posts = ref([])
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    posts.value = (await getAnnouncements()).posts
  } catch (e) {
    error.value = 'Failed to load announcements.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <a-result v-if="error" status="error" :title="error">
    <template #extra>
      <a-button type="primary" @click="load">Try again</a-button>
    </template>
  </a-result>

  <a-row v-else :gutter="[16, 16]">
    <template v-if="loading">
      <a-col v-for="n in 6" :key="n" :xs="24" :md="12" :lg="8">
        <a-card><a-skeleton active /></a-card>
      </a-col>
    </template>

    <template v-else>
      <a-col v-for="p in posts" :key="p.id" :xs="24" :md="12" :lg="8">
        <a-card :title="p.title" size="small" hoverable style="height: 100%">
          <p class="body">{{ p.body }}</p>
          <a-tag v-for="t in p.tags" :key="t">{{ t }}</a-tag>
          <div class="views">👁 {{ p.views }} views</div>
        </a-card>
      </a-col>
    </template>
  </a-row>
</template>

<style scoped>
.body { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.views { margin-top: 8px; color: #888; font-size: 12px; }
</style>