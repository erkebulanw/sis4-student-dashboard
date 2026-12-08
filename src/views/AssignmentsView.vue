<script setup>
import { ref, computed, onMounted } from 'vue'
import { getAssignments } from '../api/hub'

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: 'Task', dataIndex: 'todo', key: 'todo' },
  { title: 'Status', key: 'status', width: 140 },
]

const items = ref([])
const loading = ref(false)
const error = ref('')
const filter = ref('all')

const filtered = computed(() => {
  if (filter.value === 'done') return items.value.filter((t) => t.completed)
  if (filter.value === 'pending') return items.value.filter((t) => !t.completed)
  return items.value
})

async function load() {
  loading.value = true
  error.value = ''
  try {
    items.value = (await getAssignments()).todos
  } catch (e) {
    error.value = 'Failed to load assignments.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <a-card>
    <a-radio-group v-model:value="filter" button-style="solid" style="margin-bottom: 16px">
      <a-radio-button value="all">All</a-radio-button>
      <a-radio-button value="pending">Pending</a-radio-button>
      <a-radio-button value="done">Done</a-radio-button>
    </a-radio-group>

    <a-alert v-if="error" type="error" show-icon :message="error" style="margin-bottom: 16px">
      <template #action>
        <a-button size="small" danger @click="load">Retry</a-button>
      </template>
    </a-alert>

    <a-table
      :columns="columns"
      :data-source="filtered"
      :loading="loading"
      :pagination="{ pageSize: 8 }"
      row-key="id"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="record.completed ? 'green' : 'orange'">
            {{ record.completed ? 'Done' : 'Pending' }}
          </a-tag>
        </template>
      </template>
    </a-table>
  </a-card>
</template>