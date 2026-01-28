<script setup lang="ts">
import { ref } from 'vue'

const greeting = ref('Welcome, Stephen!')
const currentDate = new Date().toLocaleDateString()
</script>

<template>
  <div class="container">
    <div class="hero">
      <h1>{{ greeting }}</h1>
      <p class="subtitle">Your Vue 3 Learning Journey Starts Here</p>
      <p class="date">Today is {{ currentDate }}</p>
    </div>

    <div class="card">
      <h2>What You'll Learn</h2>
      <div class="learning-grid">
        <div class="learning-item">
          <h3>📦 Vue Basics</h3>
          <p>Reactivity, directives, template syntax, and data binding</p>
        </div>
        <div class="learning-item">
          <h3>🧩 Components</h3>
          <p>Props, events, slots, and component composition</p>
        </div>
        <div class="learning-item">
          <h3>🗂️ State Management</h3>
          <p>Pinia stores, computed properties, and reactive state</p>
        </div>
        <div class="learning-item">
          <h3>🛣️ Routing</h3>
          <p>Navigation, route parameters, and nested routes</p>
        </div>
      </div>
    </div>

    <div class="card highlight">
      <h2>Getting Started</h2>
      <ol>
        <li>Explore each section using the navigation above</li>
        <li>Read the code examples in each view</li>
        <li>Open the DevTools to see Vue's reactivity in action</li>
        <li>Modify the code and see the changes live</li>
        <li>Check out <code>LEARNING_GUIDE.md</code> for exercises</li>
      </ol>
    </div>

    <div class="card">
      <h2>Quick Tips</h2>
      <ul>
        <li><strong>Composition API:</strong> This project uses Vue 3's Composition API with <code>&lt;script setup&gt;</code></li>
        <li><strong>TypeScript:</strong> Type safety helps catch errors early</li>
        <li><strong>Hot Module Replacement:</strong> Changes appear instantly without page refresh</li>
        <li><strong>Vue DevTools:</strong> Install the browser extension to inspect your app</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  margin: 20px 0;
}

.hero h1 {
  font-size: 3em;
  color: white;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.5em;
  margin-bottom: 10px;
}

.date {
  opacity: 0.9;
}

.learning-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.learning-item {
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 2px solid #e9ecef;
}

.learning-item h3 {
  color: #35495e;
  margin-bottom: 10px;
}

ol, ul {
  margin-left: 20px;
}

li {
  margin: 10px 0;
}

code {
  background-color: #f4f4f4;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}
</style>
