# Quick Start Guide

Get up and running with your Vue 3 learning project in 5 minutes.

## Prerequisites

Make sure you have installed:
- Node.js (v20.19.0 or v22.12.0+)
- Yarn package manager

Check versions:
```bash
node --version
yarn --version
```

## Setup Steps

### 1. Install Dependencies (First Time Only)

```bash
yarn
```

This installs all required packages. Takes about 1-2 minutes.

### 2. Start Development Server

```bash
yarn dev
```

This starts the development server. You'll see:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 3. Open in Browser

Open your browser to: **http://localhost:5173**

You should see the home page with a purple gradient hero section!

## What to Do Next

### Navigate the App

Use the navigation bar at the top:
- **Home** - Overview and introduction
- **Vue Basics** - Interactive examples of Vue fundamentals
- **Components** - Learn about props, events, and communication
- **State Management** - Pinia store examples
- **About** - Resources and tech stack

### Open DevTools

1. Open browser DevTools (F12 or Cmd+Option+I on Mac)
2. Install Vue DevTools extension (see links in README)
3. Click the Vue tab to inspect components

### Explore the Code

Open the project in VS Code (or your preferred editor):
```bash
code .
```

Start with these files:
1. `src/App.vue` - The root component
2. `src/views/HomeView.vue` - The home page
3. `src/views/BasicsView.vue` - Interactive Vue examples
4. `src/components/TodoList.vue` - A complete component

### Make Your First Change

1. Open `src/views/HomeView.vue`
2. Find the line with `Welcome, Stephen!`
3. Change it to your preferred greeting
4. Save the file
5. Watch the browser auto-update (Hot Module Replacement)!

## Common Commands

```bash
# Start development server
yarn dev

# Type check (verify TypeScript)
yarn type-check

# Lint and fix code
yarn lint

# Format code
yarn format

# Build for production
yarn build

# Preview production build
yarn preview
```

## File Structure Overview

```
src/
├── assets/          # Styles (main.css)
├── components/      # Reusable components
│   ├── GreetingCard.vue
│   ├── CounterButton.vue
│   └── TodoList.vue
├── views/           # Page components
│   ├── HomeView.vue
│   ├── BasicsView.vue
│   ├── ComponentsView.vue
│   ├── StateView.vue
│   └── AboutView.vue
├── stores/          # Pinia stores
│   └── counter.ts
├── router/          # Vue Router
│   └── index.ts
├── App.vue          # Root component
└── main.ts          # App entry point
```

## Try These Experiments

### Experiment 1: Change a Color
1. Open `src/assets/main.css`
2. Find `#42b883` (Vue green)
3. Change it to `#e74c3c` (red)
4. See all buttons change color!

### Experiment 2: Add a Counter
1. Open `src/views/HomeView.vue`
2. Add in `<script setup>`:
   ```typescript
   const clickCount = ref(0)
   ```
3. Add in `<template>`:
   ```vue
   <button @click="clickCount++">
     Clicked {{ clickCount }} times
   </button>
   ```
4. Watch it work!

### Experiment 3: Create a Component
1. Create `src/components/HelloWorld.vue`
2. Add:
   ```vue
   <script setup lang="ts">
   const message = ref('Hello from my component!')
   </script>

   <template>
     <div class="card">
       <h2>{{ message }}</h2>
     </div>
   </template>
   ```
3. Import it in `HomeView.vue`
4. Use it: `<HelloWorld />`

## Keyboard Shortcuts in Browser

- **Cmd+R** (Mac) / **Ctrl+R** (Windows) - Refresh page
- **Cmd+Option+I** (Mac) / **F12** (Windows) - Open DevTools
- **Cmd+Shift+C** (Mac) / **Ctrl+Shift+C** (Windows) - Inspect element

## VS Code Tips

Install these extensions:
- Vue - Official (must have!)
- ESLint (for linting)
- Prettier (for formatting)

Format on save:
1. Open Settings (Cmd+,)
2. Search "format on save"
3. Check the box

## Learning Path

Follow this order:

1. **Day 1**: Explore all views in the app
2. **Day 2**: Read through `src/views/BasicsView.vue`
3. **Day 3**: Study `src/components/TodoList.vue`
4. **Day 4**: Review `src/stores/counter.ts`
5. **Day 5**: Check `LEARNING_GUIDE.md` for exercises

## Troubleshooting

### Port Already in Use
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9
# Then run yarn dev again
```

### Type Errors
```bash
yarn type-check
```
Fix any TypeScript errors shown.

### Linting Errors
```bash
yarn lint
```
Most issues auto-fix. Others shown with error message.

### Module Not Found
```bash
rm -rf node_modules
yarn
```

### Cache Issues
```bash
rm -rf node_modules/.vite
yarn dev
```

## Getting Help

- Check the Vue docs: https://vuejs.org/
- Read the code comments
- Console.log to debug
- Use Vue DevTools
- Check `VUE_CHEATSHEET.md` for syntax

## Next Steps

Once comfortable with the basics:

1. Complete exercises in `LEARNING_GUIDE.md`
2. Reference `VUE_CHEATSHEET.md` when coding
3. Build your own component
4. Add a new view and route
5. Create a new Pinia store
6. Build a complete feature from scratch

## Success Checklist

After this quick start, you should be able to:

- ✅ Run the development server
- ✅ Navigate between pages
- ✅ Open and read component files
- ✅ Make a change and see it update
- ✅ Open Vue DevTools
- ✅ Understand the file structure

If you can do all of these, you're ready to dive deeper!

---

Ready to learn? Start with the **Vue Basics** page in the app! 🚀
