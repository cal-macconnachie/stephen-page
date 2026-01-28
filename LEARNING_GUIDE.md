# Vue 3 Learning Guide

A structured path with exercises to master Vue 3 development.

## Phase 1: Fundamentals (Week 1-2)

### 1.1 Understanding Reactivity

**Concepts to Learn:**
- What is reactivity?
- `ref()` vs `reactive()`
- The `.value` property
- Template interpolation with `{{ }}`

**Exercise 1: Personal Info Card**
Create a component that displays your personal information:
- Name, age, email, favorite programming language
- Add input fields to edit each value
- Watch values change in real-time

**Exercise 2: Temperature Converter**
Build a temperature converter:
- Input field for Celsius
- Computed property for Fahrenheit
- Display both temperatures
- Allow conversion both ways

### 1.2 Event Handling & Methods

**Concepts to Learn:**
- `@click` and other event modifiers
- `.prevent`, `.stop`, `.once` modifiers
- Keyboard modifiers (`.enter`, `.esc`)
- Passing arguments to methods

**Exercise 3: Click Counter Game**
Create a clicking game:
- Count clicks within 10 seconds
- Display clicks per second
- Reset button
- High score tracking

**Exercise 4: Form Validation**
Build a signup form with:
- Email validation
- Password strength checker
- Confirm password matching
- Submit button (disabled until valid)
- Error messages

### 1.3 Conditional & List Rendering

**Concepts to Learn:**
- `v-if` vs `v-show`
- `v-for` with `:key`
- Array methods (filter, map, sort)
- Conditional classes and styles

**Exercise 5: Filterable List**
Create a searchable list of items:
- Array of 20+ items
- Search input to filter
- Sort buttons (A-Z, Z-A)
- Show count of filtered items
- Empty state when no results

**Exercise 6: Tab System**
Build a tabbed interface:
- 3-4 different tabs
- Content for each tab
- Active tab highlighting
- Keyboard navigation (arrow keys)

## Phase 2: Components (Week 3-4)

### 2.1 Props & Component Communication

**Concepts to Learn:**
- Defining props with TypeScript
- Required vs optional props
- Default values
- Prop validation
- One-way data flow

**Exercise 7: Profile Card Component**
Create a reusable profile card:
- Props: name, avatar, bio, role
- Default avatar if none provided
- Optional "verified" badge
- Use it to display 3 different profiles

**Exercise 8: Button Component Library**
Build a button component with variants:
- Props: variant (primary, secondary, danger)
- Props: size (small, medium, large)
- Props: disabled state
- Loading state with spinner

### 2.2 Custom Events

**Concepts to Learn:**
- `defineEmits` with TypeScript
- Emitting events with data
- Listening to custom events
- Event naming conventions

**Exercise 9: Rating Component**
Create a star rating component:
- Display 5 stars
- Click to set rating
- Emit rating value to parent
- Show rating in parent component

**Exercise 10: Modal Component**
Build a reusable modal:
- Show/hide via prop
- Emit "close" event
- Emit "confirm" event
- Backdrop click to close
- ESC key to close

### 2.3 Slots & Advanced Patterns

**Concepts to Learn:**
- Default slots
- Named slots
- Scoped slots
- Slot fallback content

**Exercise 11: Card Component with Slots**
Create a flexible card component:
- Named slot for header
- Default slot for content
- Named slot for footer
- Optional image slot

**Exercise 12: List Component with Scoped Slots**
Build a generic list component:
- Accepts array of any items via props
- Uses scoped slot for rendering
- Parent controls item display
- Example: user list, product list

## Phase 3: State Management (Week 5)

### 3.1 Pinia Basics

**Concepts to Learn:**
- Creating stores
- State, getters, actions
- Using stores in components
- `storeToRefs` utility

**Exercise 13: Shopping Cart Store**
Create a shopping cart:
- Store products array
- Actions: addItem, removeItem, updateQuantity
- Getter: total price
- Getter: item count
- Use in multiple components

**Exercise 14: Theme Store**
Build a theme switcher:
- Store: light/dark mode
- Action: toggleTheme
- Persist to localStorage
- Apply theme class to body

### 3.2 Advanced State Patterns

**Exercise 15: User Authentication Store**
Create an auth system:
- State: user, isLoggedIn
- Actions: login, logout
- Mock API calls with setTimeout
- Protected routes

**Exercise 16: Multi-Store App**
Build an app using multiple stores:
- User store (profile, preferences)
- Cart store (items, total)
- Products store (list, filters)
- Stores communicate with each other

## Phase 4: Routing (Week 6)

### 4.1 Vue Router Basics

**Concepts to Learn:**
- Route configuration
- `RouterLink` and `RouterView`
- Programmatic navigation
- Route parameters

**Exercise 17: Multi-Page Portfolio**
Create a portfolio site:
- Home page
- Projects page (list)
- Project detail page (with ID param)
- About page
- Contact page

**Exercise 18: Blog with Categories**
Build a simple blog:
- Posts list page
- Single post page (with slug)
- Category filter (route query params)
- Author pages

### 4.2 Advanced Routing

**Concepts to Learn:**
- Nested routes
- Navigation guards
- Route meta fields
- Lazy loading

**Exercise 19: Dashboard with Nested Routes**
Create an admin dashboard:
- Main layout with sidebar
- Nested routes for sections
- Breadcrumb navigation
- Auth guard for protected routes

**Exercise 20: Dynamic Form Router**
Build a multi-step form:
- Each step is a route
- Navigation guards prevent skipping
- Progress indicator
- Data persists across steps

## Phase 5: Real-World Projects (Week 7-8)

### Project 1: Todo App (Advanced)
Features:
- Multiple todo lists
- Categories/tags
- Due dates
- Priority levels
- Filter and sort
- LocalStorage persistence
- Dark mode
- Search functionality

### Project 2: Weather Dashboard
Features:
- Search for cities
- Display current weather
- 5-day forecast
- Save favorite cities
- Pinia store for state
- API integration (OpenWeatherMap)
- Loading states
- Error handling

### Project 3: Recipe Book
Features:
- Browse recipes
- Recipe details page
- Filter by category/cuisine
- Shopping list generator
- Favorite recipes
- Add your own recipes
- Search functionality
- Routing for all pages

### Project 4: Expense Tracker
Features:
- Add/edit/delete expenses
- Categories
- Date filtering
- Charts/graphs
- Monthly summaries
- Export data (CSV)
- Multiple accounts
- Budget warnings

## Challenge Projects

### Challenge 1: Real-Time Chat
- Multiple chat rooms
- User presence
- Message timestamps
- Emoji support
- File uploads
- Mock WebSocket (or real one)

### Challenge 2: Kanban Board
- Drag and drop cards
- Multiple columns
- Add/edit/delete cards
- Card details modal
- Persist to localStorage
- Undo functionality

### Challenge 3: E-commerce Store
- Product catalog
- Shopping cart
- Checkout flow
- Order history
- User authentication
- Product search and filters
- Review system

## Testing Your Knowledge

After completing exercises, try to:

1. **Explain Out Loud**: Can you explain each concept to someone else?
2. **Build Without Reference**: Can you build similar features from memory?
3. **Debug Confidently**: Can you identify and fix common errors?
4. **Read Others' Code**: Can you understand Vue code in the wild?
5. **Make Decisions**: Can you choose the right tool for the job?

## Common Mistakes to Avoid

- ❌ Forgetting `.value` with refs in `<script>`
- ❌ Not using `:key` in `v-for`
- ❌ Mutating props directly
- ❌ Forgetting to return values from setup
- ❌ Using `reactive()` with primitives
- ❌ Not defining emits with TypeScript
- ❌ Over-complicating component structure
- ❌ Not using computed for derived state

## Best Practices Checklist

- ✅ Use TypeScript for type safety
- ✅ Keep components small and focused
- ✅ Use composition API (`<script setup>`)
- ✅ Prefer computed over methods for calculations
- ✅ Use Pinia for shared state
- ✅ Properly type props and emits
- ✅ Use meaningful component and variable names
- ✅ Comment complex logic
- ✅ Handle loading and error states
- ✅ Test in Vue DevTools

## Resources for Each Phase

### Phase 1-2: Basics & Components
- Vue 3 Docs: Essentials
- Vue Mastery: Intro to Vue 3
- Vue School: Vue 3 Components Fundamentals

### Phase 3: State Management
- Pinia Official Docs
- Vue Mastery: Pinia Course

### Phase 4: Routing
- Vue Router Official Docs
- Vue School: Vue Router 4

### Phase 5: Projects
- Build your own ideas!
- Contribute to open source
- Code review with others

## Next Steps After This Guide

1. **Build a Full App**: Create something you'll actually use
2. **Learn Advanced Patterns**: Composables, provide/inject
3. **Testing**: Vitest, Vue Testing Library
4. **Performance**: Lazy loading, code splitting
5. **Deployment**: Netlify, Vercel, GitHub Pages
6. **Backend Integration**: REST APIs, GraphQL
7. **Advanced State**: Mutations, persistence
8. **Animation**: Vue transitions, GSAP
9. **Accessibility**: ARIA, keyboard navigation
10. **TypeScript Deep Dive**: Advanced types

## Questions to Ask Yourself

- Can I build a component from scratch?
- Do I understand when to use props vs emits?
- Can I decide when to use Pinia vs local state?
- Do I know how to structure routes?
- Can I debug Vue DevTools effectively?
- Am I following Vue best practices?
- Can I read and understand others' Vue code?

Remember: The best way to learn is by building. Don't just read - code!

Happy learning! 🚀
