<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { marked } from 'marked'
import hljs from 'highlight.js'
import { useFileOperations } from '@/composables/useFileOperations'

const router = useRouter()
const route = useRoute()
const { savePostAsMarkdown, isSupported } = useFileOperations()

const title = ref('')
const content = ref('')
const tags = ref('')
const isEditing = ref(false)
const originalSlug = ref('')
const isSaving = ref(false)

// Configure marked with highlight.js
marked.setOptions({
  highlight: function (code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(code, { language: lang }).value
      } catch (err) { }
    }
    return hljs.highlightAuto(code).value
  }
})

const preview = computed(() => {
  if (!content.value) return ''
  return marked(content.value)
})

const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const loadPost = async (slug) => {
  try {
    const savedPosts = localStorage.getItem('blog-posts')
    if (savedPosts) {
      const posts = JSON.parse(savedPosts)
      const post = posts.find(p => p.slug === slug)
      if (post) {
        title.value = post.title
        content.value = post.content
        tags.value = post.tags.join(', ')
        isEditing.value = true
        originalSlug.value = slug
      }
    }
  } catch (error) {
    console.error('Error loading post:', error)
  }
}

const savePost = async () => {
  if (!title.value.trim() || !content.value.trim()) {
    alert('Please fill in both title and content')
    return
  }

  isSaving.value = true

  const slug = generateSlug(title.value)
  const excerpt = content.value.substring(0, 150) + '...'
  const tagArray = tags.value.split(',').map(tag => tag.trim()).filter(tag => tag)

  const post = {
    slug,
    title: title.value,
    content: content.value,
    excerpt,
    tags: tagArray,
    date: isEditing.value ? (await getOriginalDate()) : new Date().toISOString()
  }

  try {
    const savedPosts = localStorage.getItem('blog-posts')
    let posts = savedPosts ? JSON.parse(savedPosts) : []

    if (isEditing.value) {
      // Update existing post
      const index = posts.findIndex(p => p.slug === originalSlug.value)
      if (index !== -1) {
        posts[index] = { ...posts[index], ...post }
      }
    } else {
      // Add new post
      posts.unshift(post)
    }

    localStorage.setItem('blog-posts', JSON.stringify(posts))
    router.push('/')
  } catch (error) {
    console.error('Error saving post:', error)
    alert('Error saving post')
  } finally {
    isSaving.value = false
  }
}

const savePostAndDownload = async () => {
  if (!title.value.trim() || !content.value.trim()) {
    alert('Please fill in both title and content')
    return
  }

  isSaving.value = true

  const slug = generateSlug(title.value)
  const excerpt = content.value.substring(0, 150) + '...'
  const tagArray = tags.value.split(',').map(tag => tag.trim()).filter(tag => tag)

  const post = {
    slug,
    title: title.value,
    content: content.value,
    excerpt,
    tags: tagArray,
    date: isEditing.value ? (await getOriginalDate()) : new Date().toISOString()
  }

  try {
    // Save to localStorage first
    const savedPosts = localStorage.getItem('blog-posts')
    let posts = savedPosts ? JSON.parse(savedPosts) : []

    if (isEditing.value) {
      const index = posts.findIndex(p => p.slug === originalSlug.value)
      if (index !== -1) {
        posts[index] = { ...posts[index], ...post }
      }
    } else {
      posts.unshift(post)
    }

    localStorage.setItem('blog-posts', JSON.stringify(posts))

    // Save as markdown file
    const result = await savePostAsMarkdown(post)
    
    if (result.success) {
      alert(`Post saved successfully! Markdown file ${result.method === 'file-system-api' ? 'saved' : 'downloaded'}.`)
      router.push('/')
    } else {
      alert(`Post saved to blog, but markdown file save failed: ${result.error}`)
      router.push('/')
    }
  } catch (error) {
    console.error('Error saving post:', error)
    alert('Error saving post')
  } finally {
    isSaving.value = false
  }
}

const getOriginalDate = async () => {
  try {
    const savedPosts = localStorage.getItem('blog-posts')
    if (savedPosts) {
      const posts = JSON.parse(savedPosts)
      const originalPost = posts.find(p => p.slug === originalSlug.value)
      return originalPost ? originalPost.date : new Date().toISOString()
    }
  } catch (error) {
    console.error('Error getting original date:', error)
  }
  return new Date().toISOString()
}

const cancel = () => {
  router.push('/')
}

onMounted(() => {
  if (route.params.slug) {
    loadPost(route.params.slug)
  }
})
</script>

<template>
  <div class="blog-editor">
    <div class="editor-header">
      <h1>{{ isEditing ? 'Edit Post' : 'New Post' }}</h1>
      <div class="editor-actions">
        <button @click="cancel" class="btn btn-outline">Cancel</button>
        <button @click="savePost" class="btn btn-secondary" :disabled="isSaving">
          {{ isSaving ? 'Saving...' : 'Save Post' }}
        </button>
        <button @click="savePostAndDownload" class="btn btn-primary" :disabled="isSaving">
          {{ isSaving ? 'Saving...' : 'Save & Download MD' }}
        </button>
      </div>
    </div>

    <div class="editor-form">
      <div class="form-group">
        <label for="title">Title</label>
        <input id="title" v-model="title" type="text" placeholder="Enter post title..." class="form-input" />
      </div>

      <div class="form-group">
        <label for="tags">Tags (comma separated)</label>
        <input id="tags" v-model="tags" type="text" placeholder="vue, javascript, coding, tutorial, web-development..." class="form-input" />
        <div class="form-help">
          Add relevant tags to help categorize your post. Use lowercase and separate with commas.
        </div>
      </div>

      <div class="editor-container">
        <div class="editor-pane">
          <label for="content">Content (Markdown)</label>
          <textarea id="content" v-model="content" placeholder="Write your post in markdown...

# Heading 1
## Heading 2

**Bold text** and *italic text*

```javascript
// Code blocks with syntax highlighting
function hello() {
  console.log('Hello, world!');
}
```

- List item 1
- List item 2" class="content-textarea"></textarea>
        </div>

        <div class="preview-pane">
          <label>Preview</label>
          <div class="preview-content" v-html="preview"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-editor {
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 0;
  background: #fafafa;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 3rem;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
  position: relative;
  z-index: 11;
}

.editor-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.editor-actions {
  display: flex;
  gap: 1rem;
}

.editor-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.form-group {
  padding: 0 3rem;
  margin-bottom: 1rem;
  margin-top: 1rem;
}

.form-group:first-child {
  margin-top: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.75rem;
  font-weight: 600;
  color: #374151;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 1rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-help {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #6b7280;
  line-height: 1.4;
}

.editor-container {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0 3rem 1.5rem 3rem;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  min-height: 0;
}

.editor-pane,
.preview-pane {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.editor-pane {
  border-right: 1px solid #e5e7eb;
}

.editor-pane label,
.preview-pane label {
  padding: 1rem 1.5rem 0.5rem 1.5rem;
  margin: 0;
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.content-textarea {
  flex: 1;
  padding: 1.5rem;
  border: none;
  font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
  font-size: 0.95rem;
  resize: none;
  outline: none;
  line-height: 1.6;
  background: #fafafa;
  min-height: 0;
}

.preview-content {
  flex: 1;
  padding: 1.5rem;
  background: white;
  overflow-y: auto;
  min-height: 0;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background: #4b5563;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline {
  background: transparent;
  color: #6b7280;
  border: 1px solid #d1d5db;
}

.btn-outline:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

/* Large screens - account for sidebar */
@media (min-width: 1025px) {
  .blog-editor {
    left: 0;
    transition: left 0.3s ease;
  }
}

@media (max-width: 1024px) {
  .blog-editor {
    position: relative;
    height: calc(100vh - 80px);
  }

  .editor-container {
    grid-template-columns: 1fr;
    margin: 0 2rem 1.5rem 2rem;
  }

  .editor-header {
    padding: 1.5rem 2rem;
  }

  .form-group {
    padding: 0 2rem;
  }
}

@media (max-width: 768px) {
  .blog-editor {
    height: calc(100vh - 80px);
  }

  .editor-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
    padding: 1rem 1.5rem;
  }

  .editor-actions {
    justify-content: center;
    flex-wrap: wrap;
  }

  .editor-container {
    margin: 0 1rem 1rem 1rem;
  }

  .form-group {
    padding: 0 1rem;
    margin-bottom: 0.75rem;
    margin-top: 0.75rem;
  }

  .form-group:first-child {
    margin-top: 1rem;
  }
}
</style>