<template>
  <header class="main-header">
    <nav class="nav-container">
      <div class="logo">
        <span>Resto</span>App
      </div>
      <div class="nav-links">
        <router-link to="/" class="nav-item">Home</router-link>
        <router-link to="/add" class="nav-item">Add Restaurant</router-link>
        <a href="#" @click.prevent="logout" class="nav-item logout-link">Logout</a>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header',
  methods: {
    logout() {
      localStorage.clear();
      this.$router.push({ name: 'Login' });
    }
  }
}
</script>

<style scoped>
.main-header {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  letter-spacing: 1px;
}

.logo span {
  color: #42b983; /* Matching the Green from the form */
}

.nav-links {
  display: flex;
  gap: 30px;
  align-items: center;
}

.nav-item {
  text-decoration: none;
  color: #666;
  font-weight: 500;
  font-size: 1rem;
  transition: color 0.3s ease;
  padding: 8px 12px;
  border-radius: 4px;
}

.nav-item:hover {
  color: #42b983;
  background-color: #f0fdf4;
}

/* Specific styling for the active router link */
.router-link-exact-active {
  color: #42b983;
  border-bottom: 2px solid #42b983;
  border-radius: 0;
}

.logout-link {
  color: #e53e3e; /* Reddish color for logout */
}

.logout-link:hover {
  background-color: #fff5f5;
  color: #c53030;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .nav-links {
    gap: 10px;
  }
  .nav-item {
    font-size: 0.9rem;
    padding: 5px;
  }
}
</style>