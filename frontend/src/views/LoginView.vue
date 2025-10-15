<template>
  <div class="login-wrapper">
    <div class="login-card">
      <img :src="logo" alt="Company Logo" class="login-logo" />
      <h2 class="login-title">Sign in</h2>

      <form @submit.prevent="handleLogin" class="login-form" novalidate>
        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" required autocomplete="username" />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input id="password" v-model="password" type="password" required autocomplete="current-password" />
        </div>

        <div class="actions">
          <button type="submit" class="btn-login" :disabled="loading">
            <span v-if="!loading">Login</span>
            <span v-else>Signing in…</span>
          </button>
        </div>

        <p class="helper" v-if="error" role="alert">{{ error }}</p>

      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logoImg from '@/assets/logo.png' // keep existing logo path if present

export default {
  name: 'LoginView',
  setup() {
    const email = ref('')
    const password = ref('')
    const loading = ref(false)
    const error = ref('')

    // Perform real backend login and store JWT
    const router = useRouter()

    async function handleLogin() {
      error.value = ''
      loading.value = true
      try {
        const res = await fetch('http://localhost:3030/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.value.trim(), password: password.value })
        });

        const data = await res.json();
        loading.value = false;
        if (!res.ok) {
          error.value = data.message || 'Login failed';
          return;
        }

        // store token and redirect
        if (data.token) localStorage.setItem('authToken', data.token);
        // mark logged in for the router guard
        localStorage.setItem('isLoggedIn', 'true');
        // navigate via router to ensure route guard works correctly
        router.push({ name: 'dashboard' });
      } catch (err) {
        loading.value = false;
        error.value = 'Network error during login';
        console.error('Login error:', err);
      }
    }

    return {
      email, password, loading, error, handleLogin, logo: logoImg
    }
  }
}
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6f7fb;
  padding: 2rem;
  box-sizing: border-box;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

.login-card {
  width: 360px;
  background: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 8px 24px rgba(36, 37, 38, 0.08);
  text-align: center;
}

.login-logo {
  height: 56px;
  object-fit: contain;
  margin-bottom: 1rem;
}

.login-title {
  margin: 0 0 1.25rem 0;
  font-size: 1.25rem;
  color: #1f2937;
  font-weight: 600;
}

.form-group {
  text-align: left;
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.375rem;
}

.form-group input {
  width: 100%;
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 1rem;
  box-sizing: border-box;
  transition: box-shadow .18s ease, border-color .12s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 6px 18px rgba(99,102,241,0.12);
}

.actions {
  margin-top: 0.5rem;
}

.btn-login {
  width: 100%;
  padding: 0.75rem;
  border-radius: 999px;
  background: linear-gradient(180deg,#4f46e5,#4338ca);
  color: white;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transform: translateZ(0);
  transition: transform .12s ease, box-shadow .12s ease, opacity .12s ease;
  box-shadow: 0 6px 20px rgba(67,56,202,0.18);
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(67,56,202,0.18);
}

.btn-login:active:not(:disabled) {
  transform: translateY(-1px) scale(.998);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: default;
  transform: none;
  box-shadow: none;
}

.helper {
  color: #dc2626;
  margin-top: 0.75rem;
  font-size: 0.9rem;
  text-align: center;
}
</style>
