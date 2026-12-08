# Student Hub (SIS 4, JS Framework Vue)

Student Dashboard built with Vue 3 and Ant Design Vue. Data is fetched from a REST API with axios.

**API:** https://dummyjson.com (users, todos, posts)

## Pages

- **Dashboard**: statistics cards (students, assignments, completed, announcements) and an assignments progress bar
- **Students**: Ant Design table with server-side pagination and search
- **Assignments**: table with status tags and a filter (All / Pending / Done)
- **Announcements**: card grid with skeleton loading

## Async states

Every page that fetches data handles:

- **loading**: `a-spin`, table `loading` prop, `a-skeleton`
- **success**: data rendered in tables, cards and statistics
- **error**: `a-alert` / `a-result` with a retry button

## Ant Design Vue components used

`a-layout`, `a-menu`, `a-card`, `a-table`, `a-input-search`, `a-avatar`, `a-tag`, `a-radio-group`, `a-statistic`, `a-progress`, `a-row` / `a-col`, `a-spin`, `a-skeleton`, `a-alert`, `a-result`, `a-button`

## Tech stack

Vue 3 (Composition API, `<script setup>`), Vue Router 4, Ant Design Vue 4, axios, Vite

## Project structure

```
src/
  api/          axios client and requests
  router/       routes (lazy loaded)
  views/        Dashboard, Students, Assignments, Announcements
  App.vue       layout (sider, header, content)
```

## Run locally

```bash
git clone https://github.com/erkebulanw/sis4-student-dashboard.git
cd sis4-student-dashboard
npm install
npm run dev
```

Open http://localhost:5173