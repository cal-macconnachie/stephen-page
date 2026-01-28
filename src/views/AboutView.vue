<script setup lang="ts">
const resources = [
  {
    title: 'Vue 3 Official Documentation',
    url: 'https://vuejs.org/',
    description: 'The best place to learn Vue - comprehensive and well-written'
  },
  {
    title: 'Vue Mastery',
    url: 'https://www.vuemastery.com/',
    description: 'High-quality video courses for all skill levels'
  },
  {
    title: 'Vue School',
    url: 'https://vueschool.io/',
    description: 'Tutorials and courses from beginner to advanced'
  },
  {
    title: 'Pinia Documentation',
    url: 'https://pinia.vuejs.org/',
    description: 'Learn about Vue\'s official state management library'
  }
]

const techStack = [
  { name: 'Vue 3', description: 'Progressive JavaScript framework', version: '3.5+' },
  { name: 'TypeScript', description: 'Type-safe JavaScript', version: '5.9+' },
  { name: 'Vite', description: 'Lightning-fast build tool', version: '7.3+' },
  { name: 'Pinia', description: 'State management', version: '3.0+' },
  { name: 'Vue Router', description: 'Client-side routing', version: '4.6+' }
]
</script>

<template>
  <div class="container">
    <h1>About This Project</h1>

    <div class="card">
      <h2>👋 Welcome Stephen!</h2>
      <p>
        This project is designed specifically as a learning environment for Vue 3.
        It includes practical examples, clear explanations, and hands-on exercises
        to help you master modern Vue development.
      </p>
    </div>

    <div class="card">
      <h2>🛠️ Tech Stack</h2>
      <div class="tech-grid">
        <div v-for="tech in techStack" :key="tech.name" class="tech-card">
          <h3>{{ tech.name }} <span class="version">{{ tech.version }}</span></h3>
          <p>{{ tech.description }}</p>
        </div>
      </div>
    </div>

    <div class="card">
      <h2>📚 Learning Resources</h2>
      <div class="resources">
        <a
          v-for="resource in resources"
          :key="resource.title"
          :href="resource.url"
          target="_blank"
          rel="noopener"
          class="resource-card"
        >
          <h3>{{ resource.title }}</h3>
          <p>{{ resource.description }}</p>
          <span class="link-arrow">→</span>
        </a>
      </div>
    </div>

    <div class="card">
      <h2>🎯 Project Structure</h2>
      <div class="code-example">
        <pre>
stephen-page/
├── src/
│   ├── assets/          # Stylesheets and static assets
│   ├── components/      # Reusable Vue components
│   ├── stores/          # Pinia state management
│   ├── views/           # Page-level components (routes)
│   ├── router/          # Vue Router configuration
│   ├── App.vue          # Root component
│   └── main.ts          # Application entry point
├── public/              # Static files
└── package.json         # Dependencies and scripts
        </pre>
      </div>
    </div>

    <div class="card">
      <h2>🚀 Available Commands</h2>
      <table class="commands-table">
        <thead>
          <tr>
            <th>Command</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>yarn dev</code></td>
            <td>Start development server with hot reload</td>
          </tr>
          <tr>
            <td><code>yarn build</code></td>
            <td>Build for production</td>
          </tr>
          <tr>
            <td><code>yarn preview</code></td>
            <td>Preview production build locally</td>
          </tr>
          <tr>
            <td><code>yarn lint</code></td>
            <td>Run ESLint to check code quality</td>
          </tr>
          <tr>
            <td><code>yarn format</code></td>
            <td>Format code with Prettier</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="highlight">
      <h3>💡 Next Steps:</h3>
      <ol>
        <li>Explore each section in the navigation</li>
        <li>Read and understand the code in each component</li>
        <li>Try modifying components and see what happens</li>
        <li>Complete the challenges in the Learning Guide</li>
        <li>Build your own components and features</li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.tech-card {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border: 2px solid #e9ecef;
}

.tech-card h3 {
  color: #35495e;
  margin-bottom: 5px;
  font-size: 1.1em;
}

.version {
  font-size: 0.8em;
  color: #42b883;
  font-weight: normal;
}

.resources {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
}

.resource-card {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 2px solid #e9ecef;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  position: relative;
}

.resource-card:hover {
  border-color: #42b883;
  transform: translateX(5px);
}

.resource-card h3 {
  color: #35495e;
  margin-bottom: 8px;
}

.link-arrow {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5em;
  color: #42b883;
}

.commands-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.commands-table th,
.commands-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e9ecef;
}

.commands-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #35495e;
}

.commands-table code {
  background-color: #f4f4f4;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}

pre {
  margin: 0;
  white-space: pre;
  font-size: 0.9em;
}

code {
  background-color: #f4f4f4;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}
</style>
