<script setup lang="ts">
import { ref } from 'vue'

// defineEmits tells Vue which events this component can emit
// TypeScript ensures type safety for emitted events
const emit = defineEmits<{
  countUpdate: [count: number]  // Event name and payload type
}>()

const localCount = ref(0)

function incrementAndEmit() {
  localCount.value++
  // Emit event to parent with the new count value
  emit('countUpdate', localCount.value)
}
</script>

<template>
  <div class="counter-button-wrapper">
    <p class="local-count">Child's local counter: {{ localCount }}</p>
    <button @click="incrementAndEmit" class="btn btn-primary">
      Click to Increment and Emit Event
    </button>
    <p class="info">
      Each click increments the local counter and emits a 'countUpdate' event to the parent.
    </p>
  </div>
</template>

<style scoped>
.counter-button-wrapper {
  background-color: white;
  border: 2px solid #42b883;
  padding: 20px;
  border-radius: 8px;
  margin-top: 15px;
}

.local-count {
  font-size: 1.2em;
  font-weight: bold;
  color: #42b883;
  margin-bottom: 15px;
}

.info {
  margin-top: 15px;
  font-size: 0.9em;
  color: #666;
  padding-top: 15px;
  border-top: 1px solid #e9ecef;
}
</style>
