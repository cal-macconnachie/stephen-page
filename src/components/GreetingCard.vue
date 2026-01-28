<script setup lang="ts">
// Props allow parent components to pass data to children
// TypeScript interface defines the shape of our props
interface Props {
  name: string
}

// Using defineProps with TypeScript
defineProps<Props>()

// You can also provide default values
// withDefaults(defineProps<Props>(), {
//   name: 'Guest'
// })
</script>

<template>
  <div class="greeting-card">
    <h3>Hello, {{ name }}! 👋</h3>
    <p>Welcome to Vue 3 component communication.</p>
    <p class="info">This component receives the name "{{ name }}" as a prop from its parent.</p>
  </div>
</template>

<style scoped>
.greeting-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin-top: 15px;
}

.greeting-card h3 {
  color: white;
  margin-bottom: 10px;
}

.info {
  font-size: 0.9em;
  opacity: 0.9;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
}
</style>
