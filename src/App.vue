<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const { isLoggedIn, currentUser, logout } = useAuth()
const route = useRoute()

const sidebarOpen = ref(false)

const isEditorPage = computed(() => {
  return route.path.includes('/editor')
})

const handleLogout = () => {
  logout()
  sidebarOpen.value = false
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}
</script>

<template>
  <div id="app" :class="{ 'sidebar-open': sidebarOpen && isEditorPage }">
    <!-- Hamburger Menu Button (Large screens + Editor) -->
    <button v-if="isEditorPage" @click="toggleSidebar" class="hamburger-btn" :class="{ 'active': sidebarOpen }">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <!-- Sidebar Navigation (Large screens + Editor) -->
    <nav v-if="isEditorPage" class="sidebar" :class="{ 'open': sidebarOpen }">
      <div class="sidebar-header">
        <router-link to="/" class="sidebar-brand" @click="closeSidebar">Vue Blogg</router-link>
      </div>
      <div class="sidebar-content">
        <div class="sidebar-links">
          <router-link to="/" class="sidebar-link" @click="closeSidebar">
            <span class="sidebar-icon">📚</span>
            Articles
          </router-link>
          <router-link v-if="isLoggedIn" to="/editor" class="sidebar-link" @click="closeSidebar">
            <span class="sidebar-icon">✏️</span>
            Write
          </router-link>
        </div>
        <div class="sidebar-footer">
          <div v-if="isLoggedIn" class="sidebar-user">
            <div class="user-info">
              <span class="user-avatar">👤</span>
              <span class="user-name">{{ currentUser?.name }}</span>
            </div>
            <button @click="handleLogout" class="sidebar-logout-btn">Logout</button>
          </div>
          <router-link v-else to="/login" class="sidebar-link login-link" @click="closeSidebar">
            <span class="sidebar-icon">🔐</span>
            Login
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Top Navigation (Small screens or non-editor pages) -->
    <nav v-if="!isEditorPage" class="navbar">
      <div class="nav-container">
        <router-link to="/" class="nav-brand">Vue Blogg</router-link>
        <div class="nav-links">
          <router-link to="/" class="nav-link">Articles</router-link>
          <router-link v-if="isLoggedIn" to="/editor" class="nav-link">Write</router-link>
          <div v-if="isLoggedIn" class="user-menu">
            <span class="user-name">{{ currentUser?.name }}</span>
            <button @click="handleLogout" class="logout-btn">Logout</button>
          </div>
          <router-link v-else to="/login" class="nav-link login-link">Login</router-link>
        </div>
      </div>
    </nav>

    <!-- Mobile Top Navigation (Small screens + Editor) -->
    <nav v-if="isEditorPage" class="mobile-navbar">
      <div class="mobile-nav-container">
        <router-link to="/" class="mobile-nav-brand">Vue Blogg</router-link>
        <div class="mobile-nav-actions">
          <router-link v-if="isLoggedIn" to="/" class="mobile-nav-btn">Done</router-link>
          <router-link v-else to="/login" class="mobile-nav-btn">Login</router-link>
        </div>
      </div>
    </nav>

    <!-- Sidebar Overlay -->
    <div v-if="isEditorPage && sidebarOpen" class="sidebar-overlay" @click="closeSidebar"></div>

    <main class="main-content" :class="{ 'with-sidebar': isEditorPage }">
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #fafafa;
  color: #333;
  line-height: 1.6;
}
</style>

<style scoped>
/* Hamburger Menu Button */
.hamburger-btn {
  position: fixed;
  top: 1.5rem;
  left: 1.5rem;
  z-index: 1001;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  width: 48px;
  height: 48px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.hamburger-btn:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

.hamburger-btn span {
  width: 20px;
  height: 2px;
  background: #374151;
  transition: all 0.3s ease;
  border-radius: 1px;
}

.hamburger-btn.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger-btn.active span:nth-child(2) {
  opacity: 0;
}

.hamburger-btn.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}

/* Sidebar Navigation */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  height: 100vh;
  background: white;
  border-right: 1px solid #e5e7eb;
  z-index: 1000;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.sidebar.open {
  transform: translateX(0);
}

.sidebar-header {
  padding: 2rem 1.5rem 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.sidebar-brand {
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
}

.sidebar-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem 0;
}

.sidebar-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0 1rem;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1rem;
  color: #6b7280;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 500;
}

.sidebar-link:hover {
  background: #f9fafb;
  color: #374151;
}

.sidebar-link.router-link-active {
  background: #eff6ff;
  color: #3b82f6;
}

.sidebar-icon {
  font-size: 1.2rem;
  width: 24px;
  text-align: center;
}

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid #f3f4f6;
}

.sidebar-user {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #f9fafb;
  border-radius: 8px;
}

.user-avatar {
  font-size: 1.5rem;
}

.user-name {
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
}

.sidebar-logout-btn {
  width: 100%;
  background: transparent;
  border: 1px solid #d1d5db;
  color: #6b7280;
  padding: 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}

.sidebar-logout-btn:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

/* Sidebar Overlay */
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* Top Navigation (Non-editor pages) */
.navbar {
  background: white;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 3rem;
  width: 100%;
}

.nav-brand {
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  color: #6b7280;
  text-decoration: none;
  padding: 0.5rem 0;
  font-weight: 500;
  transition: color 0.2s;
  position: relative;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #3b82f6;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -1rem;
  left: 0;
  right: 0;
  height: 2px;
  background: #3b82f6;
}

.login-link {
  background: #3b82f6;
  color: white !important;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.login-link:hover {
  background: #2563eb;
}

.login-link::after {
  display: none;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logout-btn {
  background: transparent;
  border: 1px solid #d1d5db;
  color: #6b7280;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

/* Mobile Navigation (Editor pages) */
.mobile-navbar {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
  display: none;
}

.mobile-nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
}

.mobile-nav-brand {
  color: #111827;
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
}

.mobile-nav-btn {
  background: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: background-color 0.2s;
}

.mobile-nav-btn:hover {
  background: #2563eb;
}

/* Main Content */
.main-content {
  min-height: calc(100vh - 80px);
  transition: margin-left 0.3s ease;
}

.main-content.with-sidebar {
  min-height: 100vh;
  position: relative;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hamburger-btn {
    display: none;
  }

  .sidebar {
    display: none;
  }

  .mobile-navbar {
    display: block;
  }

  .main-content.with-sidebar {
    min-height: calc(100vh - 80px);
  }
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0 1.5rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .user-menu .user-name {
    display: none;
  }
}

@media (min-width: 1025px) {
  .mobile-navbar {
    display: none !important;
  }

  .main-content.with-sidebar {
    position: static;
  }
}
</style>
