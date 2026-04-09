<template>
  <div class="login-page">
    <div class="login-card">
      <div class="brand">
        <img class="logo" src="../assets/logo.svg" alt="App Logo">
        <h2>Welcome Back</h2>
        <p>Login to manage your restaurants</p>
      </div>

      <form @submit.prevent="myLogin" class="login-form">
        <div class="input-container">
          <label>Email Address</label>
          <input 
            type="email" 
            v-model="email" 
            placeholder="e.g. alex@example.com"
            class="prime-input"
          >
        </div>

        <div class="input-container">
          <label>Password</label>
          <input 
            type="password" 
            v-model="password" 
            placeholder="••••••••"
            class="prime-input"
          >
        </div>

        <button type="submit" class="login-btn">Sign In</button>
      </form>

      <div class="footer">
        <span>New here?</span>
        <router-link to="sign-up" class="signup-link">Create an account</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    async myLogin() {
  if (!this.email || !this.password) {
    alert('Please fill in both fields');
    return;
  }
  
  try {
    // 1. Fetch data
    const result = await axios.get(`http://localhost:3000/user?email=${this.email.toLowerCase()}&password=${this.password}`);
    
    // 2. Log result to console (F12) to see exactly what the server sends back
    console.log("Server Response:", result.data);

    if (result.status === 200 && result.data.length > 0) {
      // 3. Save to localStorage
      localStorage.setItem('user-info', JSON.stringify(result.data[0]));
      
      // 4. Verify it was saved
      console.log("Saved to storage:", localStorage.getItem('user-info'));

      // 5. Navigate
      this.$router.push({ name: 'Home' });
    } else {
      alert('Invalid email or password. Please check your spelling.');
    }
  } catch (error) {
    console.error("Login Error:", error);
    alert("Cannot connect to server. Is json-server running on port 3000?");
  }
}
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8fafc;
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.brand {
  margin-bottom: 30px;
}

.logo {
  width: 60px;
  margin-bottom: 15px;
}

h2 {
  color: #1e293b;
  font-size: 1.5rem;
  margin-bottom: 8px;
}

p {
  color: #64748b;
  font-size: 0.9rem;
}

.login-form {
  text-align: left;
}

.input-container {
  margin-bottom: 20px;
}

.input-container label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
}

.prime-input {
  width: 100%;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.prime-input:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.login-btn {
  width: 100%;
  padding: 14px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
  margin-top: 10px;
}

.login-btn:hover {
  background-color: #38a169;
}

.footer {
  margin-top: 25px;
  font-size: 0.9rem;
  color: #64748b;
}

.signup-link {
  color: #42b983;
  text-decoration: none;
  font-weight: 600;
  margin-left: 5px;
}

.signup-link:hover {
  text-decoration: underline;
}
</style>