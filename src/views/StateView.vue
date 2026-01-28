<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import { storeToRefs } from 'pinia'

// Access the Pinia store
const counterStore = useCounterStore()

// Extract reactive properties (maintains reactivity)
const { count, doubleCount } = storeToRefs(counterStore)

// Methods can be accessed directly
const { increment } = counterStore
</script>

<template>
  <div class="container">
    <h1>State Management with Pinia</h1>

    <div class="card">
      <h2>What is Pinia?</h2>
      <p>
        Pinia is Vue's official state management library. It allows you to share reactive state
        across multiple components without prop drilling.
      </p>
    </div>

    <div class="card">
      <h2>Using the Counter Store</h2>
      <p>This store is defined in <code>src/stores/counter.ts</code></p>

      <div class="code-example">
        <pre>// In the store
const count = ref(0)
const doubleCount = computed(() => count.value * 2)
function increment() {
  count.value++
}</pre>
      </div>

      <div class="demo">
        <div class="stat-grid">
          <div class="stat-box">
            <div class="stat-value">{{ count }}</div>
            <div class="stat-label">Count</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">{{ doubleCount }}</div>
            <div class="stat-label">Double Count</div>
          </div>
        </div>

        <button @click="increment" class="btn btn-primary">
          Increment Store Counter
        </button>
      </div>
    </div>

    <div class="card">
      <h2>How to Use Stores</h2>
      <div class="steps">
        <div class="step">
          <h3>1. Import the store</h3>
          <div class="code-example">
            <pre>import { useCounterStore } from '@/stores/counter'</pre>
          </div>
        </div>

        <div class="step">
          <h3>2. Initialize in your component</h3>
          <div class="code-example">
            <pre>const counterStore = useCounterStore()</pre>
          </div>
        </div>

        <div class="step">
          <h3>3. Extract reactive refs</h3>
          <div class="code-example">
            <pre>const { count, doubleCount } = storeToRefs(counterStore)</pre>
          </div>
        </div>

        <div class="step">
          <h3>4. Use state and actions</h3>
          <div class="code-example">
            <pre>&lt;button @click="counterStore.increment()"&gt;{{ count }}&lt;/button&gt;</pre>
          </div>
        </div>
      </div>
    </div>

    <div class="highlight">
      <h3>💡 When to Use State Management:</h3>
      <ul>
        <li>When multiple components need access to the same data</li>
        <li>When prop drilling becomes too complex</li>
        <li>For user authentication state</li>
        <li>For app-wide settings and configuration</li>
        <li>For cached API data</li>
      </ul>
    </div>

    <div class="card">
      <h2>Challenge Exercise</h2>
      <p>Try creating a new store for managing a shopping cart:</p>
      <ol>
        <li>Create <code>src/stores/cart.ts</code></li>
        <li>Add state for cart items (array of products)</li>
        <li>Add actions: addItem, removeItem, clearCart</li>
        <li>Add a computed property for total price</li>
        <li>Use the store in a new component</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.demo {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 4px;
  margin-top: 15px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  border: 2px solid #42b883;
}

.stat-value {
  font-size: 3em;
  font-weight: bold;
  color: #42b883;
}

.stat-label {
  font-size: 0.9em;
  color: #666;
  margin-top: 5px;
}

.steps {
  margin-top: 20px;
}

.step {
  margin-bottom: 20px;
}

.step h3 {
  color: #42b883;
  margin-bottom: 10px;
}

pre {
  margin: 0;
  white-space: pre-wrap;
}

code {
  background-color: #f4f4f4;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}
</style>
