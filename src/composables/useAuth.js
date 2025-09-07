import { ref, computed } from 'vue'

const isLoggedIn = ref(false)
const currentUser = ref(null)

// Check if user is logged in on app start
const savedAuth = localStorage.getItem('vue-blogg-auth')
if (savedAuth) {
  const authData = JSON.parse(savedAuth)
  isLoggedIn.value = authData.isLoggedIn
  currentUser.value = authData.user
}

export function useAuth() {
  const login = (username, password) => {
    // Simple demo authentication - in real app, this would call an API
    if (username === 'admin' && password === 'password') {
      isLoggedIn.value = true
      currentUser.value = { username: 'admin', name: 'Blog Admin' }
      
      // Save to localStorage
      localStorage.setItem('vue-blogg-auth', JSON.stringify({
        isLoggedIn: true,
        user: currentUser.value
      }))
      
      return { success: true }
    } else {
      return { success: false, error: 'Invalid credentials' }
    }
  }

  const logout = () => {
    isLoggedIn.value = false
    currentUser.value = null
    localStorage.removeItem('vue-blogg-auth')
  }

  const isAuthenticated = computed(() => isLoggedIn.value)

  return {
    isLoggedIn: isAuthenticated,
    currentUser: computed(() => currentUser.value),
    login,
    logout
  }
}