# Technology Stack

## Core Framework
- **Vue 3** (^3.5.18) - Progressive JavaScript framework using Composition API
- **Vite** (^7.0.6) - Fast build tool and development server
- **Vue Router** - Client-side routing for SPA navigation

## Blog-Specific Libraries
- **marked** - Markdown parser and compiler
- **highlight.js** - Syntax highlighting for code blocks
- **GitHub Dark theme** - Code highlighting theme

## Build System & Tooling
- **@vitejs/plugin-vue** - Official Vue plugin for Vite
- **vite-plugin-vue-devtools** - Vue DevTools integration for development

## Development Setup
- ES Modules (`"type": "module"`)
- Path alias: `@` points to `./src` directory
- Hot module replacement (HMR) enabled

## Common Commands

### Development
```bash
npm run dev          # Start development server with hot reload
```

### Build & Deploy
```bash
npm run build        # Build for production (minified)
npm run preview      # Preview production build locally
```

### Package Management
```bash
npm install          # Install dependencies
```

## Code Style Guidelines
- Use Vue 3 Composition API with `<script setup>`
- Prefer single-file components (.vue)
- Use scoped CSS for component styles
- Import paths should use `@/` alias for src directory