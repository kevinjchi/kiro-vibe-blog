import { ref } from 'vue'

export function useFileOperations() {
  const isSupported = ref(typeof window !== 'undefined' && 'showSaveFilePicker' in window)

  const sanitizeFilename = (title) => {
    return title
      .replace(/[<>:"/\\|?*]/g, '') // Remove invalid filename characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .toLowerCase()
      .substring(0, 100) // Limit length
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const createMarkdownContent = (post) => {
    const frontMatter = `---
title: "${post.title}"
date: ${post.date}
lastUpdated: ${new Date().toISOString()}
tags: [${post.tags.map(tag => `"${tag}"`).join(', ')}]
slug: ${post.slug}
---

# ${post.title}

*Last updated: ${formatDate(new Date().toISOString())}*

${post.content}
`
    return frontMatter
  }

  const savePostAsMarkdown = async (post) => {
    try {
      const filename = `${sanitizeFilename(post.title)}.md`
      const markdownContent = createMarkdownContent(post)

      if (isSupported.value) {
        // Use File System Access API for modern browsers
        const fileHandle = await window.showSaveFilePicker({
          suggestedName: filename,
          types: [{
            description: 'Markdown files',
            accept: { 'text/markdown': ['.md'] }
          }]
        })

        const writable = await fileHandle.createWritable()
        await writable.write(markdownContent)
        await writable.close()

        return { success: true, method: 'file-system-api' }
      } else {
        // Fallback to download for older browsers
        const blob = new Blob([markdownContent], { type: 'text/markdown' })
        const url = URL.createObjectURL(blob)
        
        const link = document.createElement('a')
        link.href = url
        link.download = filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        URL.revokeObjectURL(url)

        return { success: true, method: 'download' }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return { success: false, error: 'User cancelled the save operation' }
      }
      console.error('Error saving markdown file:', error)
      return { success: false, error: error.message }
    }
  }

  const saveAllPostsAsMarkdown = async () => {
    try {
      const savedPosts = localStorage.getItem('blog-posts')
      if (!savedPosts) {
        return { success: false, error: 'No posts found to save' }
      }

      const posts = JSON.parse(savedPosts)
      const results = []

      for (const post of posts) {
        const result = await savePostAsMarkdown(post)
        results.push({ title: post.title, ...result })
      }

      return { success: true, results }
    } catch (error) {
      console.error('Error saving all posts:', error)
      return { success: false, error: error.message }
    }
  }

  return {
    isSupported,
    savePostAsMarkdown,
    saveAllPostsAsMarkdown,
    sanitizeFilename,
    createMarkdownContent
  }
}