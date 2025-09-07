# Project Structure

## Root Directory
```
vue-blogg/
├── public/           # Static assets (favicon, etc.)
├── src/              # Source code
├── node_modules/     # Dependencies (auto-generated)
├── .kiro/           # Kiro configuration and steering
├── .vscode/         # VS Code settings
├── index.html       # Entry HTML file
├── package.json     # Project configuration
├── vite.config.js   # Vite build configuration
└── README.md        # Project documentation
```

## Source Directory (`src/`)
```
src/
├── assets/          # Static assets (CSS, images, fonts)
├── components/      # Reusable Vue components
├── App.vue          # Root application component
└── main.js          # Application entry point
```

## File Naming Conventions
- **Components**: PascalCase (e.g., `HelloWorld.vue`, `TheWelcome.vue`)
- **Assets**: kebab-case for CSS files (e.g., `main.css`)
- **Config files**: lowercase with extensions (e.g., `vite.config.js`)

## Import Patterns
- Use `@/` alias for imports from src directory
- Components imported in PascalCase
- CSS imports at the top of main.js

## Component Structure
Vue components should follow this structure:
1. `<script setup>` - Composition API logic
2. `<template>` - HTML template
3. `<style scoped>` - Component-specific styles