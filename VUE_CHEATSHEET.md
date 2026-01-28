# Vue 3 Cheatsheet

Quick reference for Vue 3 with Composition API and TypeScript.

## Template Syntax

### Text Interpolation
```vue
<template>
  <p>{{ message }}</p>
  <p>{{ count * 2 }}</p>
  <p>{{ user.name.toUpperCase() }}</p>
</template>
```

### Directives

```vue
<!-- Bind attribute -->
<img :src="imageUrl" :alt="imageAlt">
<div :class="{ active: isActive }">
<div :style="{ color: textColor }">

<!-- Bind multiple classes -->
<div :class="['base-class', { active: isActive }]">

<!-- Two-way binding -->
<input v-model="message">

<!-- Conditional rendering -->
<p v-if="isVisible">Shown if true</p>
<p v-else-if="isLoading">Loading...</p>
<p v-else>Fallback</p>

<!-- Show/hide (keeps in DOM) -->
<p v-show="isVisible">Toggle visibility</p>

<!-- List rendering -->
<li v-for="item in items" :key="item.id">{{ item.name }}</li>
<li v-for="(item, index) in items" :key="index">{{ index }}: {{ item }}</li>

<!-- Event handling -->
<button @click="handleClick">Click</button>
<button @click="count++">Increment</button>
<button @click="handleClick($event, 'arg')">With args</button>

<!-- Event modifiers -->
<form @submit.prevent="onSubmit">
<div @click.stop="handleClick">
<button @click.once="runOnce">
<input @keyup.enter="submit">
<input @keyup.esc="cancel">
```

## Composition API Basics

### Script Setup
```vue
<script setup lang="ts">
// Automatically imports and exposes to template
import { ref, computed } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>
```

### Reactive State

```typescript
import { ref, reactive, computed, watch } from 'vue'

// ref - for primitives (strings, numbers, booleans)
const count = ref(0)
const message = ref('Hello')
count.value++  // Access with .value in script
// {{ count }} in template (no .value needed)

// reactive - for objects
const state = reactive({
  count: 0,
  user: { name: 'John' }
})
state.count++  // No .value needed

// computed - derived state
const doubled = computed(() => count.value * 2)
const fullName = computed(() => `${firstName.value} ${lastName.value}`)

// watch - side effects
watch(count, (newVal, oldVal) => {
  console.log(`Count changed from ${oldVal} to ${newVal}`)
})

// watch multiple sources
watch([count, message], ([newCount, newMsg]) => {
  console.log(newCount, newMsg)
})

// immediate watch
watch(count, (val) => {
  console.log(val)
}, { immediate: true })
```

## Components

### Defining Props
```vue
<script setup lang="ts">
// Basic props
interface Props {
  title: string
  count?: number  // Optional
}

const props = defineProps<Props>()

// With defaults
const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// Array props
interface Props {
  items: string[]
}

// Object props
interface User {
  name: string
  email: string
}

interface Props {
  user: User
}
</script>
```

### Emitting Events
```vue
<script setup lang="ts">
// Define emits with TypeScript
const emit = defineEmits<{
  update: [value: string]  // Event name and payload type
  close: []  // No payload
  submit: [data: FormData]
}>()

// Emit events
function handleClick() {
  emit('update', 'new value')
}

function handleClose() {
  emit('close')
}
</script>

<template>
  <button @click="emit('close')">Close</button>
</template>
```

### Using Components
```vue
<script setup lang="ts">
import MyComponent from './MyComponent.vue'
import { ref } from 'vue'

const name = ref('John')

function handleUpdate(value: string) {
  console.log('Updated:', value)
}
</script>

<template>
  <!-- Pass props -->
  <MyComponent :name="name" :count="42" />

  <!-- Listen to events -->
  <MyComponent @update="handleUpdate" />

  <!-- Both -->
  <MyComponent
    :title="title"
    :items="items"
    @update="handleUpdate"
    @close="isOpen = false"
  />
</template>
```

## v-model

### Basic Usage
```vue
<!-- Text input -->
<input v-model="message">

<!-- Checkbox -->
<input type="checkbox" v-model="isChecked">

<!-- Radio -->
<input type="radio" value="option1" v-model="selected">
<input type="radio" value="option2" v-model="selected">

<!-- Select -->
<select v-model="selected">
  <option>Option 1</option>
  <option>Option 2</option>
</select>

<!-- Multiple select -->
<select v-model="selected" multiple>
  <option>Option 1</option>
  <option>Option 2</option>
</select>

<!-- Textarea -->
<textarea v-model="message"></textarea>
```

### v-model Modifiers
```vue
<!-- Trim whitespace -->
<input v-model.trim="message">

<!-- Convert to number -->
<input v-model.number="age">

<!-- Update on change (not input) -->
<input v-model.lazy="message">
```

### Custom v-model
```vue
<!-- Parent -->
<MyComponent v-model="value" />
<!-- Same as: -->
<MyComponent
  :modelValue="value"
  @update:modelValue="value = $event"
/>

<!-- Child component -->
<script setup lang="ts">
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function updateValue(newValue: string) {
  emit('update:modelValue', newValue)
}
</script>

<template>
  <input
    :value="modelValue"
    @input="updateValue($event.target.value)"
  >
</template>
```

## Lifecycle Hooks

```typescript
import {
  onMounted,
  onUpdated,
  onUnmounted,
  onBeforeMount,
  onBeforeUpdate,
  onBeforeUnmount
} from 'vue'

// Component is mounted to DOM
onMounted(() => {
  console.log('Component mounted')
  // Fetch data, setup listeners, etc.
})

// Component is updated
onUpdated(() => {
  console.log('Component updated')
})

// Component is about to be unmounted
onUnmounted(() => {
  console.log('Cleanup')
  // Remove listeners, cancel requests, etc.
})
```

## Pinia Store

### Creating a Store
```typescript
// stores/counter.ts
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  // State
  const count = ref(0)

  // Getters (computed)
  const doubleCount = computed(() => count.value * 2)

  // Actions (methods)
  function increment() {
    count.value++
  }

  function incrementBy(amount: number) {
    count.value += amount
  }

  return { count, doubleCount, increment, incrementBy }
})
```

### Using a Store
```vue
<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import { storeToRefs } from 'pinia'

const counterStore = useCounterStore()

// Extract reactive refs (maintains reactivity)
const { count, doubleCount } = storeToRefs(counterStore)

// Actions can be destructured directly
const { increment, incrementBy } = counterStore
</script>

<template>
  <p>Count: {{ count }}</p>
  <p>Double: {{ doubleCount }}</p>
  <button @click="increment">+1</button>
  <button @click="incrementBy(5)">+5</button>
</template>
```

## Vue Router

### Defining Routes
```typescript
// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue')  // Lazy load
    },
    {
      path: '/user/:id',
      name: 'user',
      component: UserView
    }
  ]
})

export default router
```

### Using Router
```vue
<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Programmatic navigation
function goToAbout() {
  router.push('/about')
  // or
  router.push({ name: 'about' })
}

function goToUser(id: number) {
  router.push({ name: 'user', params: { id } })
}

// Access route params
const userId = route.params.id

// Access query params
const page = route.query.page
</script>

<template>
  <!-- Declarative navigation -->
  <RouterLink to="/">Home</RouterLink>
  <RouterLink :to="{ name: 'about' }">About</RouterLink>
  <RouterLink :to="`/user/${userId}`">User</RouterLink>

  <!-- Router view -->
  <RouterView />
</template>
```

## TypeScript Interfaces

```typescript
// Define types for your data
interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user'
}

interface Todo {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

// Use in component
const user = ref<User | null>(null)
const todos = ref<Todo[]>([])

// Props interface
interface Props {
  user: User
  todos: Todo[]
  isLoading?: boolean
}

// Emit interface
const emit = defineEmits<{
  update: [todo: Todo]
  delete: [id: number]
}>()
```

## Common Patterns

### Loading State
```vue
<script setup lang="ts">
const isLoading = ref(false)
const data = ref(null)
const error = ref(null)

async function fetchData() {
  isLoading.value = true
  error.value = null
  try {
    const response = await fetch('/api/data')
    data.value = await response.json()
  } catch (e) {
    error.value = e.message
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div v-if="isLoading">Loading...</div>
  <div v-else-if="error">Error: {{ error }}</div>
  <div v-else>{{ data }}</div>
</template>
```

### Debounced Search
```vue
<script setup lang="ts">
import { ref, watch } from 'vue'

const searchQuery = ref('')
const searchResults = ref([])
let timeoutId: number

watch(searchQuery, (newQuery) => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    // Perform search
    performSearch(newQuery)
  }, 300)
})

async function performSearch(query: string) {
  // API call here
}
</script>

<template>
  <input v-model="searchQuery" placeholder="Search...">
  <ul>
    <li v-for="result in searchResults" :key="result.id">
      {{ result.name }}
    </li>
  </ul>
</template>
```

### Form Handling
```vue
<script setup lang="ts">
import { ref, reactive } from 'vue'

const formData = reactive({
  name: '',
  email: '',
  password: ''
})

const errors = ref<Record<string, string>>({})

function validateForm() {
  errors.value = {}

  if (!formData.name) {
    errors.value.name = 'Name is required'
  }

  if (!formData.email.includes('@')) {
    errors.value.email = 'Invalid email'
  }

  return Object.keys(errors.value).length === 0
}

function handleSubmit() {
  if (validateForm()) {
    // Submit form
    console.log('Form submitted:', formData)
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <input v-model="formData.name" placeholder="Name">
      <span v-if="errors.name">{{ errors.name }}</span>
    </div>

    <div>
      <input v-model="formData.email" type="email" placeholder="Email">
      <span v-if="errors.email">{{ errors.email }}</span>
    </div>

    <button type="submit">Submit</button>
  </form>
</template>
```

## Quick Tips

- Use `ref()` for primitives, `reactive()` for objects
- Always use `:key` in `v-for`
- Don't mutate props directly
- Use computed for derived state
- Use `storeToRefs()` to maintain store reactivity
- Type your props and emits with TypeScript
- Use `onMounted` for side effects, not top-level code
- Prefer composition API over options API
- Keep components small and focused
- Use meaningful names for everything

## Common Errors

```typescript
// ❌ Wrong: Forgetting .value
const count = ref(0)
count++  // Error!

// ✅ Correct:
count.value++

// ❌ Wrong: Mutating props
const props = defineProps<{ count: number }>()
props.count++  // Don't do this!

// ✅ Correct: Emit event to parent
const emit = defineEmits<{ update: [count: number] }>()
emit('update', props.count + 1)

// ❌ Wrong: No key in v-for
<div v-for="item in items">{{ item }}</div>

// ✅ Correct:
<div v-for="item in items" :key="item.id">{{ item }}</div>

// ❌ Wrong: Using reactive with primitives
const count = reactive(0)  // Won't work

// ✅ Correct:
const count = ref(0)
```

## Resources

- [Vue 3 Docs](https://vuejs.org/)
- [Pinia Docs](https://pinia.vuejs.org/)
- [Vue Router Docs](https://router.vuejs.org/)
- [TypeScript Docs](https://www.typescriptlang.org/)
