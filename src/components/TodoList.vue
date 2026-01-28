<script setup lang="ts">
import { ref, computed } from 'vue'

// Define a TypeScript interface for type safety
interface Todo {
  id: number
  text: string
  completed: boolean
}

// Reactive state
const todos = ref<Todo[]>([
  { id: 1, text: 'Learn Vue 3 basics', completed: true },
  { id: 2, text: 'Understand components', completed: false },
  { id: 3, text: 'Master state management', completed: false }
])

const newTodoText = ref('')
const filter = ref<'all' | 'active' | 'completed'>('all')

// Computed properties
const filteredTodos = computed(() => {
  if (filter.value === 'active') {
    return todos.value.filter(todo => !todo.completed)
  }
  if (filter.value === 'completed') {
    return todos.value.filter(todo => todo.completed)
  }
  return todos.value
})

const activeTodoCount = computed(() => {
  return todos.value.filter(todo => !todo.completed).length
})

// Methods
function addTodo() {
  if (newTodoText.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: newTodoText.value,
      completed: false
    })
    newTodoText.value = ''
  }
}

function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

function removeTodo(id: number) {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>

<template>
  <div class="todo-list">
    <div class="todo-header">
      <h3>My Todo List</h3>
      <p class="todo-stats">{{ activeTodoCount }} tasks remaining</p>
    </div>

    <div class="add-todo">
      <input
        v-model="newTodoText"
        @keyup.enter="addTodo"
        type="text"
        placeholder="What needs to be done?"
        class="todo-input"
      >
      <button @click="addTodo" class="btn btn-primary">Add</button>
    </div>

    <div class="filter-buttons">
      <button
        @click="filter = 'all'"
        :class="['filter-btn', { active: filter === 'all' }]"
      >
        All
      </button>
      <button
        @click="filter = 'active'"
        :class="['filter-btn', { active: filter === 'active' }]"
      >
        Active
      </button>
      <button
        @click="filter = 'completed'"
        :class="['filter-btn', { active: filter === 'completed' }]"
      >
        Completed
      </button>
    </div>

    <ul class="todos">
      <li
        v-for="todo in filteredTodos"
        :key="todo.id"
        :class="['todo-item', { completed: todo.completed }]"
      >
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggleTodo(todo.id)"
          class="todo-checkbox"
        >
        <span class="todo-text">{{ todo.text }}</span>
        <button @click="removeTodo(todo.id)" class="remove-btn">×</button>
      </li>
    </ul>

    <div v-if="filteredTodos.length === 0" class="empty-state">
      <p>{{ filter === 'all' ? 'No todos yet!' : `No ${filter} todos` }}</p>
    </div>
  </div>
</template>

<style scoped>
.todo-list {
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  margin-top: 15px;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.todo-header h3 {
  color: #35495e;
  margin: 0;
}

.todo-stats {
  color: #666;
  font-size: 0.9em;
}

.add-todo {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 10px 15px;
  border: 2px solid #e9ecef;
  border-radius: 4px;
  font-size: 14px;
}

.todo-input:focus {
  outline: none;
  border-color: #42b883;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #42b883;
}

.filter-btn.active {
  background-color: #42b883;
  color: white;
  border-color: #42b883;
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #e9ecef;
  transition: background-color 0.2s ease;
}

.todo-item:hover {
  background-color: #f8f9fa;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #999;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  color: #2c3e50;
}

.remove-btn {
  background: none;
  border: none;
  color: #e74c3c;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  line-height: 1;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.todo-item:hover .remove-btn {
  opacity: 1;
}

.remove-btn:hover {
  color: #c0392b;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
}
</style>
