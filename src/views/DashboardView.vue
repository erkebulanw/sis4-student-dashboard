<script setup>
import { ref, computed, onMounted } from 'vue'
import { getOverview } from '../api/hub'

const stats = ref(null)
const loading = ref(false)
const error = ref('')

const percent = computed(() =>
  stats.value ? Math.round((stats.value.done / stats.value.assignments) * 100) : 0,
)

async function load() {
  loading.value = true
  error.value = ''
  try {
    stats.value = await getOverview()
  } catch (e) {
    error.value = 'Failed to load dashboard data.'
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

  <a-spin v-else :spinning="loading">
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card><a-statistic title="Students" :value="stats?.students ?? 0" /></a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card><a-statistic title="Assignments" :value="stats?.assignments ?? 0" /></a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card><a-statistic title="Completed" :value="stats?.done ?? 0" /></a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card><a-statistic title="Announcements" :value="stats?.announcements ?? 0" /></a-card>
      </a-col>
    </a-row>

    <a-card title="Assignments progress" style="margin-top: 16px">
      <a-progress :percent="percent" />
    </a-card>
  </a-spin>
</template>