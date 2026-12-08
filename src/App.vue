<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  DashboardOutlined,
  TeamOutlined,
  CheckSquareOutlined,
  NotificationOutlined,
} from '@ant-design/icons-vue'

const route = useRoute()
const router = useRouter()

// /students/5 тоже подсвечивает пункт /students
const selectedKeys = computed(() => ['/' + (route.path.split('/')[1] || '')])

function onMenuClick({ key }) {
  router.push(key)
}
</script>

<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider breakpoint="lg" collapsed-width="0">
      <div class="logo">🎓 Student Hub</div>
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="selectedKeys"
        @click="onMenuClick"
      >
        <a-menu-item key="/">
          <template #icon><DashboardOutlined /></template>
          Dashboard
        </a-menu-item>
        <a-menu-item key="/students">
          <template #icon><TeamOutlined /></template>
          Students
        </a-menu-item>
        <a-menu-item key="/assignments">
          <template #icon><CheckSquareOutlined /></template>
          Assignments
        </a-menu-item>
        <a-menu-item key="/announcements">
          <template #icon><NotificationOutlined /></template>
          Announcements
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <a-layout>
      <a-layout-header class="header">
        <h3>{{ route.meta.title }}</h3>
      </a-layout-header>
      <a-layout-content class="content">
        <RouterView />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<style>
body { margin: 0; }
.logo { color: #fff; font-size: 18px; font-weight: 600; padding: 16px; text-align: center; }
.header { background: #fff; padding: 0 24px; box-shadow: 0 1px 4px rgba(0,0,0,.08); }
.header h3 { margin: 0; line-height: 64px; }
.content { margin: 24px; }
</style>