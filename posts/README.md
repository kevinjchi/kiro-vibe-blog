# Blog Posts

This directory contains exported markdown files from your Vue Blogg posts.

## File Format

Each exported post includes:
- **Front matter** with metadata (title, date, tags, slug)
- **Last updated date** in the title area
- **Full markdown content** of the post

## File Naming

Files are named using the post title with:
- Invalid filename characters removed
- Spaces replaced with hyphens
- Lowercase formatting
- `.md` extension

## Example Structure

```markdown
---
title: "My Blog Post"
date: 2024-08-29T10:00:00.000Z
lastUpdated: 2024-08-29T15:30:00.000Z
tags: ["vue", "javascript", "tutorial"]
slug: my-blog-post
---

# My Blog Post

*Last updated: August 29, 2024*

Your post content here...
```

## Usage

These files can be:
- Imported into other blogging platforms
- Used as backups of your content
- Edited in any markdown editor
- Version controlled with Git