<script setup lang="ts">
import { ref } from 'vue'
import GreetingCard from '@/components/GreetingCard.vue'
import CounterButton from '@/components/CounterButton.vue'
import TodoList from '@/components/TodoList.vue'

const userName = ref('Stephen')
const parentCounter = ref(0)

function handleCountUpdate(newCount: number) {
  parentCounter.value = newCount
  console.log('Count updated in parent:', newCount)
}
</script>

<template>
  <div class="container">
    <h1>Component Communication</h1>

    <div class="card">
      <h2>1. Props (Parent → Child)</h2>
      <p>Props allow you to pass data from parent to child components.</p>
      <div class="code-example">
        <pre>&lt;GreetingCard :name="userName" /&gt;</pre>
      </div>
      <div class="demo">
        <input v-model="userName" type="text" placeholder="Enter your name">
        <GreetingCard :name="userName" />
      </div>
    </div>

    <div class="card">
      <h2>2. Events (Child → Parent)</h2>
      <p>Child components emit events to communicate with parents.</p>
      <div class="code-example">
        <pre>// Child emits: emit('countUpdate', newValue)
// Parent listens: @countUpdate="handleCountUpdate"</pre>
      </div>
      <div class="demo">
        <p><strong>Parent's counter value:</strong> {{ parentCounter }}</p>
        <CounterButton @count-update="handleCountUpdate" />
      </div>
    </div>

    <div class="card">
      <h2>3. Complete Example: Todo List</h2>
      <p>A real-world component combining props, events, v-for, and v-model.</p>
      <div class="demo">
        <TodoList />
      </div>
    </div>

    <div class="highlight">
      <h3>💡 Component Best Practices:</h3>
      <ul>
        <li><strong>Single Responsibility:</strong> Each component should do one thing well</li>
        <li><strong>Props Down, Events Up:</strong> Data flows down via props, events flow up</li>
        <li><strong>TypeScript:</strong> Define prop types for better safety</li>
        <li><strong>Naming:</strong> Use PascalCase for component names</li>
      </ul>
    </div>

    <div class="card">
      <h2>📁 Component Files</h2>
      <p>Check out these component files to see how they work:</p>
      <ul>
        <li><code>src/components/GreetingCard.vue</code></li>
        <li><code>src/components/CounterButton.vue</code></li>
        <li><code>src/components/TodoList.vue</code></li>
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
  width: 100%;
  max-width: 300px;
  margin-bottom: 15px;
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
