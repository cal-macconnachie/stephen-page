<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <nav class="nav">
      <div class="container">
        <ul>
          <li><RouterLink to="/">Home</RouterLink></li>
          <li><RouterLink to="/basics">Vue Basics</RouterLink></li>
          <li><RouterLink to="/components">Components</RouterLink></li>
          <li><RouterLink to="/state">State Management</RouterLink></li>
          <li><RouterLink to="/about">About</RouterLink></li>
        </ul>
      </div>
    </nav>

    <main>
      <RouterView />
    </main>

    <footer style="text-align: center; padding: 40px; color: #666;">
      <p>Stephen's Vue 3 Learning Project | Built with Vue 3 + TypeScript + Vite</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
