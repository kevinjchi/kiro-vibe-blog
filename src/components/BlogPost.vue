<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { marked } from 'marked'
import hljs from 'highlight.js'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const route = useRoute()
const { isLoggedIn } = useAuth()

const post = ref(null)
const loading = ref(true)
const notFound = ref(false)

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

const renderedContent = computed(() => {
  if (!post.value?.content) return ''
  return marked(post.value.content)
})

const loadPost = async (slug) => {
  try {
    const savedPosts = localStorage.getItem('blog-posts')
    if (savedPosts) {
      const posts = JSON.parse(savedPosts)
      const foundPost = posts.find(p => p.slug === slug)
      if (foundPost) {
        post.value = foundPost
      } else {
        notFound.value = true
      }
    } else {
      notFound.value = true
    }
  } catch (error) {
    console.error('Error loading post:', error)
    notFound.value = true
  } finally {
    loading.value = false
  }
}

const editPost = () => {
  router.push(`/editor/${post.value.slug}`)
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  loadPost(route.params.slug)
})
</script>

<template>
  <div class="blog-post">
    <div v-if="loading" class="loading">Loading post...</div>

    <div v-else-if="notFound" class="not-found">
      <h1>Post Not Found</h1>
      <p>The post you're looking for doesn't exist.</p>
      <button @click="goBack" class="btn btn-primary">Back to Posts</button>
    </div>

    <article v-else class="post-content">
      <header class="post-header">
        <div class="post-nav">
          <button @click="goBack" class="btn btn-outline">← Back to Posts</button>
          <button v-if="isLoggedIn" @click="editPost" class="btn btn-secondary">Edit Post</button>
        </div>

        <h1 class="post-title">{{ post.title }}</h1>

        <div class="post-meta">
          <span class="post-date">{{ new Date(post.date).toLocaleDateString() }}</span>
          <div class="post-tags">
            <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </header>

      <div class="post-body" v-html="renderedContent"></div>
    </article>
  </div>
</template>

<style scoped>
.blog-post {
  max-width: 1800px;
  margin: 0 auto;
  padding: 2rem 3rem;
}

.loading,
.not-found {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.post-nav {
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.post-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e1e5e9;
}

.post-date {
  color: #888;
  font-size: 0.9rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tag {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: lowercase;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
  transition: all 0.2s ease;
}

.tag:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.btn-primary {
  background: #42b883;
  color: white;
}

.btn-secondary {
  background: #2c3e50;
  color: white;
}

.btn-outline {
  background: transparent;
  color: #42b883;
  border: 1px solid #42b883;
}

.btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}
</style>

<style>
/* Global styles for rendered markdown content */
.post-body {
  line-height: 1.7;
  color: #333;
}

.post-body h1,
.post-body h2,
.post-body h3,
.post-body h4,
.post-body h5,
.post-body h6 {
  color: #2c3e50;
  margin: 2rem 0 1rem 0;
}

.post-body h1 {
  font-size: 2rem;
}

.post-body h2 {
  font-size: 1.7rem;
}

.post-body h3 {
  font-size: 1.4rem;
}

.post-body p {
  margin-bottom: 1.5rem;
}

.post-body pre {
  background: #282c34;
  padding: 1.5rem;
  border-radius: 8px;
  overflow-x: auto;
  margin: 1.5rem 0;
}

.post-body code {
  background: #f8f9fa;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.post-body pre code {
  background: transparent;
  padding: 0;
  color: #abb2bf;
}

.post-body blockquote {
  border-left: 4px solid #42b883;
  padding-left: 1rem;
  margin: 1.5rem 0;
  color: #666;
  font-style: italic;
}

.post-body ul,
.post-body ol {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

.post-body li {
  margin-bottom: 0.5rem;
}

.post-body a {
  color: #42b883;
  text-decoration: none;
}

.post-body a:hover {
  text-decoration: underline;
}

.post-body img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 1rem 0;
}

.post-body table {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
}

.post-body th,
.post-body td {
  border: 1px solid #ddd;
  padding: 0.75rem;
  text-align: left;
}

.post-body th {
  background: #f8f9fa;
  font-weight: 600;
}
</style>