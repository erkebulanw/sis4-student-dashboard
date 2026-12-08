<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getStudents } from '../api/students'

const columns = [
  { title: 'Student', key: 'name' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
  { title: 'University', dataIndex: 'university', key: 'university' },
]

const students = ref([])
const loading = ref(false)
const error = ref('')
const search = ref('')

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: false,
})

async function loadStudents() {
  loading.value = true
  error.value = ''
  try {
    const data = await getStudents({
      page: pagination.current,
      pageSize: pagination.pageSize,
      search: search.value.trim(),
    })
    students.value = data.users
    pagination.total = data.total
  } catch (e) {
    error.value = 'Failed to load students. Check your connection and try again.'
  } finally {
    loading.value = false
  }
}

function onTableChange(pag) {
  pagination.current = pag.current
  loadStudents()
}

function onSearch() {
  pagination.current = 1
  loadStudents()
}

onMounted(loadStudents)
</script>

<template>
  <a-card>
    <a-input-search
      v-model:value="search"
      placeholder="Search students by name"
      allow-clear
      enter-button
      style="max-width: 360px; margin-bottom: 16px"
      @search="onSearch"
    />

    <a-alert
      v-if="error"
      type="error"
      show-icon
      :message="error"
      style="margin-bottom: 16px"
    >
      <template #action>
        <a-button size="small" danger @click="loadStudents">Retry</a-button>
      </template>
    </a-alert>

    <a-table
      :columns="columns"
      :data-source="students"
      :loading="loading"
      :pagination="pagination"
      row-key="id"
      @change="onTableChange"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'name'">
          <a-avatar :src="record.image" style="margin-right: 8px" />
          {{ record.firstName }} {{ record.lastName }}
        </template>
      </template>
    </a-table>
  </a-card>
</template>