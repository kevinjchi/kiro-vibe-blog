<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useFileOperations } from '@/composables/useFileOperations'

const router = useRouter()
const { isLoggedIn } = useAuth()
const { saveAllPostsAsMarkdown, isSupported } = useFileOperations()
const posts = ref([])
const loading = ref(true)
const isExporting = ref(false)

const createExamplePosts = () => {
  return [
    {
      slug: 'get-started-with-vue-blogg',
      title: 'Get started with Vue Blogg',
      content: '# Get started with Vue Blogg\n\nCreating a blog with Vue Blogg is a command away, as well as deploying to many platforms.\n\n## What is Vue Blogg?\n\nVue Blogg is a modern, fast, and feature-rich blogging platform built with Vue 3 and Vite. It provides everything you need to create beautiful, performant blogs with markdown support and syntax highlighting.\n\n## Key Features\n\n- **Markdown Support**: Write your posts in markdown with live preview\n- **Syntax Highlighting**: Beautiful code highlighting for all major languages\n- **Fast Performance**: Built with Vite for lightning-fast development and builds\n- **Modern Design**: Clean, responsive design that looks great on all devices\n- **Easy Deployment**: Deploy anywhere with static site generation\n\n## Getting Started\n\n```bash\n# Clone the repository\ngit clone https://github.com/your-username/vue-blogg.git\n\n# Install dependencies\nnpm install\n\n# Start development server\nnpm run dev\n```\n\n## Writing Your First Post\n\nCreating a new post is simple:\n\n1. Click the "Write" button in the navigation\n2. Add your title and tags\n3. Write your content in markdown\n4. Preview your post in real-time\n5. Save and publish!\n\n```javascript\n// Example code block\nfunction createPost(title, content) {\n  return {\n    title,\n    content,\n    date: new Date(),\n    published: true\n  }\n}\n```\n\nHappy blogging! 🚀',
      excerpt: 'Creating a blog with Vue Blogg is a command away, as well as deploying to many platforms.',
      tags: ['vue', 'blogging', 'getting-started'],
      date: '2024-08-29T10:00:00.000Z'
    },
    {
      slug: 'configure-vue-blogg',
      title: 'Configure Vue Blogg',
      content: '# Configure Vue Blogg\n\nLearn how to configure Vue Blogg with the app.config.ts file.\n\n## Configuration Options\n\nVue Blogg provides several configuration options to customize your blog:\n\n### Basic Configuration\n\n```typescript\n// app.config.ts\nexport default {\n  title: "My Awesome Blog",\n  description: "A blog about web development and technology",\n  author: "Your Name",\n  theme: "default"\n}\n```\n\n### Advanced Settings\n\nYou can also configure:\n\n- **Syntax highlighting themes**\n- **Custom CSS variables**\n- **SEO settings**\n- **Social media integration**\n\n```css\n/* Custom theme variables */\n:root {\n  --primary-color: #3b82f6;\n  --secondary-color: #6b7280;\n  --background-color: #fafafa;\n}\n```\n\n## Deployment Configuration\n\nConfigure your deployment settings:\n\n```json\n{\n  "build": {\n    "outDir": "dist",\n    "assetsDir": "assets"\n  }\n}\n```',
      excerpt: 'Learn how to configure Vue Blogg with the app.config.ts file.',
      tags: ['configuration', 'setup', 'customization'],
      date: '2024-08-28T14:30:00.000Z'
    },
    {
      slug: 'write-articles',
      title: 'Write Articles',
      content: '# Write Articles\n\nWriting Markdown articles in Vue Blogg is straightforward.\n\n## Markdown Syntax\n\nVue Blogg supports full markdown syntax:\n\n### Headers\nUse # for headers:\n\n```markdown\n# H1 Header\n## H2 Header\n### H3 Header\n```\n\n### Code Blocks\n\nSyntax highlighting is built-in:\n\n```python\ndef hello_world():\n    print("Hello, World!")\n    return True\n\n# Call the function\nhello_world()\n```\n\n```javascript\nconst greet = (name) => {\n  console.log("Hello, " + name + "!")\n}\n\ngreet("Vue Blogg")\n```\n\n### Lists and Links\n\n- Create **bullet lists**\n- Add [links](https://vuejs.org)\n- Use *emphasis* and **strong** text\n\n### Tables\n\n| Feature | Supported |\n|---------|-----------|\n| Markdown | ✅ |\n| Syntax Highlighting | ✅ |\n| Live Preview | ✅ |\n| Mobile Responsive | ✅ |\n\n## Best Practices\n\n1. Use descriptive titles\n2. Add relevant tags\n3. Include code examples\n4. Keep paragraphs concise\n5. Use proper heading hierarchy',
      excerpt: 'Writing Markdown articles in Vue Blogg is straightforward.',
      tags: ['writing', 'markdown', 'tutorial'],
      date: '2024-08-27T09:15:00.000Z'
    },
    {
      slug: 'customize-vue-blogg',
      title: 'Customize Vue Blogg',
      content: '# Customize Vue Blogg\n\nLeverage the tokens.config.ts to give your identity to Vue Blogg.\n\n## Theme Customization\n\nVue Blogg uses CSS custom properties for easy theming:\n\n```css\n:root {\n  /* Primary colors */\n  --color-primary: #3b82f6;\n  --color-primary-dark: #2563eb;\n  \n  /* Background colors */\n  --color-bg: #fafafa;\n  --color-surface: #ffffff;\n  \n  /* Text colors */\n  --color-text: #111827;\n  --color-text-muted: #6b7280;\n}\n```\n\n## Custom Components\n\nCreate your own components with Vue single-file components.\n\n## Layout Customization\n\nModify the layout structure:\n\n```typescript\n// layouts/default.vue\nexport default {\n  components: {\n    Header,\n    Footer,\n    Sidebar\n  }\n}\n```',
      excerpt: 'Leverage the tokens.config.ts to give your identity to Vue Blogg.',
      tags: ['customization', 'theming', 'css'],
      date: '2024-08-26T16:45:00.000Z'
    }
  ]
}

const loadPosts = async () => {
  try {
    // Get list of posts from localStorage (simulating file system)
    const savedPosts = localStorage.getItem('blog-posts')
    if (savedPosts) {
      posts.value = JSON.parse(savedPosts)
    } else {
      // If no posts exist, create example posts
      const examplePosts = createExamplePosts()
      posts.value = examplePosts
      localStorage.setItem('blog-posts', JSON.stringify(examplePosts))
    }
  } catch (error) {
    console.error('Error loading posts:', error)
  } finally {
    loading.value = false
  }
}

const featuredPost = computed(() => posts.value[0])
const otherPosts = computed(() => posts.value.slice(1))

const viewPost = (slug) => {
  router.push(`/post/${slug}`)
}

const editPost = (slug) => {
  router.push(`/editor/${slug}`)
}

const deletePost = (slug) => {
  if (confirm('Are you sure you want to delete this post?')) {
    posts.value = posts.value.filter(post => post.slug !== slug)
    localStorage.setItem('blog-posts', JSON.stringify(posts.value))
  }
}

const exportAllPosts = async () => {
  if (posts.value.length === 0) {
    alert('No posts to export')
    return
  }

  isExporting.value = true
  
  try {
    const result = await saveAllPostsAsMarkdown()
    
    if (result.success) {
      const successCount = result.results.filter(r => r.success).length
      const failCount = result.results.filter(r => !r.success).length
      
      if (failCount === 0) {
        alert(`Successfully exported ${successCount} posts as markdown files!`)
      } else {
        alert(`Exported ${successCount} posts successfully. ${failCount} posts failed to export.`)
      }
    } else {
      alert(`Export failed: ${result.error}`)
    }
  } catch (error) {
    console.error('Export error:', error)
    alert('An error occurred during export')
  } finally {
    isExporting.value = false
  }
}

onMounted(loadPosts)
</script>

<template>
  <div class="blog-list">
    <div v-if="loading" class="loading">Loading posts...</div>

    <div v-else-if="posts.length === 0" class="empty-state">
      <div class="empty-content">
        <h1>Welcome to Vue Blogg</h1>
        <p>Start creating amazing content with markdown support and syntax highlighting.</p>
        <router-link v-if="isLoggedIn" to="/editor" class="btn btn-primary">Create Your First Post</router-link>
        <router-link v-else to="/login" class="btn btn-primary">Login to Create Posts</router-link>
      </div>
    </div>

    <div v-else class="blog-content">
      <!-- Hero Section with Featured Post -->
      <section class="hero-section" v-if="featuredPost">
        <div class="hero-content">
          <div class="hero-image">
            <div class="gradient-overlay"></div>
          </div>
          <div class="hero-text">
            <h1 class="hero-title">{{ featuredPost.title }}</h1>
            <p class="hero-excerpt">{{ featuredPost.excerpt }}</p>
            <div class="hero-tags" v-if="featuredPost.tags && featuredPost.tags.length > 0">
              <span v-for="tag in featuredPost.tags.slice(0, 4)" :key="tag" class="hero-tag">{{ tag }}</span>
            </div>
            <div class="hero-meta">
              <span class="hero-date">{{ new Date(featuredPost.date).toLocaleDateString('en-US', {
                year:
                  'numeric', month: 'long', day: 'numeric'
              }) }}</span>
            </div>
            <div class="hero-actions">
              <button @click="viewPost(featuredPost.slug)" class="btn btn-primary">Read Article</button>
              <button v-if="isLoggedIn" @click="editPost(featuredPost.slug)" class="btn btn-outline">Edit</button>
              <button v-if="isLoggedIn && posts.length > 0" @click="exportAllPosts" class="btn btn-secondary" :disabled="isExporting">
                {{ isExporting ? 'Exporting...' : 'Export All as MD' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Other Posts Grid -->
      <section class="posts-section" v-if="otherPosts.length > 0">
        <div class="container">
          <div class="posts-grid">
            <article v-for="post in otherPosts" :key="post.slug" class="post-card" @click="viewPost(post.slug)">
              <div class="card-image">
                <div class="gradient-bg"></div>
              </div>
              <div class="card-content">
                <h3 class="card-title">{{ post.title }}</h3>
                <p class="card-excerpt">{{ post.excerpt }}</p>
                <div class="card-tags" v-if="post.tags && post.tags.length > 0">
                  <span v-for="tag in post.tags.slice(0, 3)" :key="tag" class="card-tag">{{ tag }}</span>
                  <span v-if="post.tags.length > 3" class="card-tag-more">+{{ post.tags.length - 3 }}</span>
                </div>
                <div class="card-meta">
                  <span class="card-date">{{ new Date(post.date).toLocaleDateString('en-US', {
                    year:
                      'numeric', month: 'long', day: 'numeric'
                  }) }}</span>
                </div>
              </div>
              <div v-if="isLoggedIn" class="card-actions" @click.stop>
                <button @click="editPost(post.slug)" class="btn-icon" title="Edit">✏️</button>
                <button @click="deletePost(post.slug)" class="btn-icon" title="Delete">🗑️</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Floating Action Button -->
      <router-link v-if="isLoggedIn" to="/editor" class="fab" title="Write new post">
        <span>✏️</span>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.blog-list {
  min-height: 100vh;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
  font-size: 1.1rem;
  color: #6b7280;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 2rem;
}

.empty-content {
  text-align: center;
  max-width: 500px;
}

.empty-content h1 {
  font-size: 3rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
}

.empty-content p {
  font-size: 1.2rem;
  color: #6b7280;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.hero-section {
  position: relative;
  height: 600px;
  margin-bottom: 5rem;
  overflow: hidden;
}

.hero-content {
  position: relative;
  height: 100%;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 0 3rem;
  gap: 4rem;
}

.hero-image {
  position: relative;
  height: 480px;
  border-radius: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
}

.gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

.hero-text {
  padding: 2rem 0;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-excerpt {
  font-size: 1.2rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.hero-tag {
  background: rgba(255, 255, 255, 0.9);
  color: #3b82f6;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: lowercase;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(59, 130, 246, 0.2);
  transition: all 0.2s ease;
}

.hero-tag:hover {
  background: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.hero-meta {
  margin-bottom: 2rem;
}

.hero-date {
  color: #9ca3af;
  font-size: 0.95rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.posts-section {
  padding: 2rem 0 4rem;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 3rem;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 2.5rem;
}

.post-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.card-image {
  height: 200px;
  position: relative;
  overflow: hidden;
}

.gradient-bg {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg,
      hsl(var(--hue, 200), 70%, 60%) 0%,
      hsl(calc(var(--hue, 200) + 60), 70%, 70%) 100%);
}

.post-card:nth-child(1) .gradient-bg {
  --hue: 200;
}

.post-card:nth-child(2) .gradient-bg {
  --hue: 280;
}

.post-card:nth-child(3) .gradient-bg {
  --hue: 120;
}

.post-card:nth-child(4) .gradient-bg {
  --hue: 40;
}

.post-card:nth-child(5) .gradient-bg {
  --hue: 320;
}

.post-card:nth-child(6) .gradient-bg {
  --hue: 160;
}

.card-content {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.75rem;
  line-height: 1.4;
}

.card-excerpt {
  color: #6b7280;
  margin-bottom: 1rem;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.card-tag {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: lowercase;
}

.card-tag-more {
  background: #e5e7eb;
  color: #6b7280;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.card-meta {
  margin-bottom: 1rem;
}

.card-date {
  color: #9ca3af;
  font-size: 0.875rem;
}

.card-actions {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.post-card:hover .card-actions {
  opacity: 1;
}

.btn-icon {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.btn-icon:hover {
  background: white;
  transform: scale(1.1);
}

.fab {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 56px;
  height: 56px;
  background: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  z-index: 50;
}

.fab:hover {
  transform: scale(1.1);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.fab span {
  font-size: 1.5rem;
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover {
  background: #2563eb;
}

.btn-outline {
  background: transparent;
  color: #3b82f6;
  border: 1px solid #3b82f6;
}

.btn-outline:hover {
  background: #3b82f6;
  color: white;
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

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .posts-grid {
    grid-template-columns: 1fr;
  }

  .empty-content h1 {
    font-size: 2rem;
  }
}
</style>