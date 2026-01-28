<script setup lang="ts">
import { ref, computed, watch } from 'vue'

// Reactive state with ref
const message = ref('Hello Vue!')
const counter = ref(0)
const isVisible = ref(true)
const items = ref(['Vue', 'React', 'Angular', 'Svelte'])
const newItem = ref('')

// Computed property (automatically updates when dependencies change)
const doubledCounter = computed(() => counter.value * 2)
const itemCount = computed(() => items.value.length)

// Methods
function increment() {
  counter.value++
}

function decrement() {
  counter.value--
}

function toggleVisibility() {
  isVisible.value = !isVisible.value
}

function addItem() {
  if (newItem.value.trim()) {
    items.value.push(newItem.value)
    newItem.value = ''
  }
}

function removeItem(index: number) {
  items.value.splice(index, 1)
}

// Watcher (runs side effects when reactive data changes)
watch(counter, (newVal, oldVal) => {
  console.log(`Counter changed from ${oldVal} to ${newVal}`)
})
</script>

<template>
  <div class="container">
    <h1>Vue 3 Basics</h1>

    <div class="card">
      <h2>1. Reactive Data with ref()</h2>
      <p>The <code>ref()</code> function creates reactive data that Vue tracks.</p>
      <div class="code-example">
        <pre>const message = ref('Hello Vue!')</pre>
      </div>
      <div class="demo">
        <input v-model="message" type="text" placeholder="Edit the message">
        <p><strong>Output:</strong> {{ message }}</p>
      </div>
    </div>

    <div class="card">
      <h2>2. Event Handling</h2>
      <p>Use <code>@click</code> (or <code>v-on:click</code>) to handle events.</p>
      <div class="demo">
        <p><strong>Counter:</strong> {{ counter }}</p>
        <button @click="increment" class="btn btn-primary">Increment (+1)</button>
        <button @click="decrement" class="btn btn-secondary">Decrement (-1)</button>
      </div>
    </div>

    <div class="card">
      <h2>3. Computed Properties</h2>
      <p>Computed properties automatically recalculate when their dependencies change.</p>
      <div class="code-example">
        <pre>const doubledCounter = computed(() => counter.value * 2)</pre>
      </div>
      <div class="demo">
        <p><strong>Counter:</strong> {{ counter }}</p>
        <p><strong>Doubled:</strong> {{ doubledCounter }}</p>
      </div>
    </div>

    <div class="card">
      <h2>4. Conditional Rendering (v-if / v-show)</h2>
      <p><code>v-if</code> adds/removes elements from DOM. <code>v-show</code> toggles CSS display.</p>
      <div class="demo">
        <button @click="toggleVisibility" class="btn btn-primary">
          {{ isVisible ? 'Hide' : 'Show' }} Message
        </button>
        <p v-if="isVisible" style="margin-top: 10px; color: #42b883;">
          👋 This message is conditionally rendered!
        </p>
      </div>
    </div>

    <div class="card">
      <h2>5. List Rendering (v-for)</h2>
      <p>Use <code>v-for</code> to render lists. Always include a unique <code>:key</code>.</p>
      <div class="demo">
        <p><strong>Frameworks ({{ itemCount }} items):</strong></p>
        <ul>
          <li v-for="(item, index) in items" :key="index">
            {{ item }}
            <button @click="removeItem(index)" style="margin-left: 10px;">❌</button>
          </li>
        </ul>
        <div style="margin-top: 15px;">
          <input
            v-model="newItem"
            @keyup.enter="addItem"
            type="text"
            placeholder="Add a framework"
          >
          <button @click="addItem" class="btn btn-primary" style="margin-left: 10px;">
            Add
          </button>
        </div>
      </div>
    </div>

    <div class="highlight">
      <h3>💡 Try This:</h3>
      <ul>
        <li>Open the browser console and watch the messages from the <code>watch()</code> function</li>
        <li>Try modifying the computed property formula</li>
        <li>Add more items to the list</li>
        <li>Look at the source code in <code>src/views/BasicsView.vue</code></li>
      </ul>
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

.demo input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-right: 10px;
}

.demo button {
  margin-right: 10px;
}

pre {
  margin: 0;
  white-space: pre-wrap;
}

ul {
  list-style-position: inside;
}

li {
  margin: 8px 0;
}

code {
  background-color: #f4f4f4;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}
</style>
