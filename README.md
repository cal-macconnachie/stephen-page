# Stephen's Vue 3 Learning Project

A comprehensive, hands-on learning environment for mastering Vue 3, TypeScript, and modern frontend development.

## What's Inside

This project is specifically designed as a learning resource with:

- **Interactive Examples**: Live demonstrations of Vue 3 core concepts
- **Well-Commented Code**: Every component includes explanations
- **Progressive Difficulty**: Start with basics, advance to complex patterns
- **Real-World Examples**: Todo lists, forms, state management, routing
- **Best Practices**: Learn Vue the right way from the start

## Tech Stack

- **Vue 3.5+** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type safety and better developer experience
- **Vite** - Lightning-fast development server and build tool
- **Pinia** - Official state management for Vue
- **Vue Router** - Client-side routing
- **ESLint + Prettier** - Code quality and formatting

## Quick Start

### 1. Install Dependencies

```sh
yarn
```

### 2. Start Development Server

```sh
yarn dev
```

Open your browser to `http://localhost:5173`

### 3. Explore the App

Navigate through the sections:
- **Home**: Overview and getting started
- **Vue Basics**: Reactivity, directives, event handling
- **Components**: Props, events, and component communication
- **State Management**: Pinia stores and global state
- **About**: Resources and project structure

## Project Structure

```
stephen-page/
├── src/
│   ├── assets/          # Stylesheets
│   │   └── main.css     # Global styles
│   ├── components/      # Reusable components
│   │   ├── GreetingCard.vue
│   │   ├── CounterButton.vue
│   │   └── TodoList.vue
│   ├── views/           # Page components
│   │   ├── HomeView.vue
│   │   ├── BasicsView.vue
│   │   ├── ComponentsView.vue
│   │   ├── StateView.vue
│   │   └── AboutView.vue
│   ├── stores/          # Pinia stores
│   │   └── counter.ts
│   ├── router/          # Vue Router config
│   │   └── index.ts
│   ├── App.vue          # Root component
│   └── main.ts          # Application entry
├── public/              # Static assets
├── LEARNING_GUIDE.md    # Exercises and challenges
└── VUE_CHEATSHEET.md    # Quick reference guide
```

## Available Commands

| Command | Description |
|---------|-------------|
| `yarn dev` | Start dev server with hot reload |
| `yarn build` | Build for production |
| `yarn preview` | Preview production build |
| `yarn lint` | Check code with ESLint |
| `yarn format` | Format code with Prettier |
| `yarn type-check` | Check TypeScript types |

## Learning Path

1. **Start with Basics** (`src/views/BasicsView.vue`)
   - Reactive data with `ref()`
   - Event handling
   - Computed properties
   - Conditional and list rendering

2. **Master Components** (`src/views/ComponentsView.vue`)
   - Props (parent to child communication)
   - Events (child to parent communication)
   - Building reusable components

3. **Understand State Management** (`src/views/StateView.vue`)
   - When to use Pinia
   - Creating and using stores
   - Sharing state across components

4. **Complete the Exercises** (See `LEARNING_GUIDE.md`)
   - Hands-on challenges
   - Build real features
   - Test your knowledge

## Development Tools Setup

### VS Code Extensions (Recommended)

- [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) - Vue language support
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) - TypeScript support in Vue files
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) - Code linting
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) - Code formatting

### Browser DevTools

**Chrome/Edge/Brave:**
- [Vue.js DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- Enable Custom Formatters: DevTools → Settings → Console → Enable custom formatters

**Firefox:**
- [Vue.js DevTools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## Learning Resources

- [Vue 3 Official Docs](https://vuejs.org/) - Comprehensive guide
- [Pinia Docs](https://pinia.vuejs.org/) - State management
- [Vue Router Docs](https://router.vuejs.org/) - Routing
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide
- [Vue Mastery](https://www.vuemastery.com/) - Video courses
- [Vue School](https://vueschool.io/) - Interactive tutorials

## Tips for Success

- **Read the code**: Every component is documented with comments
- **Experiment**: Modify code and see what happens
- **Use DevTools**: Inspect component state and reactivity
- **Console log**: Add console.logs to understand data flow
- **Ask questions**: Comment your questions in code
- **Build projects**: The best way to learn is by building

## Next Steps

1. Read through `LEARNING_GUIDE.md` for structured exercises
2. Reference `VUE_CHEATSHEET.md` for quick syntax reminders
3. Start building your own components
4. Try creating a new view with routing
5. Build a complete feature using everything you've learned

## Need Help?

- Check the Vue 3 docs: https://vuejs.org/
- Review the code comments in each file
- Experiment in the browser DevTools
- Build small features to test your understanding

Happy learning, Stephen!
