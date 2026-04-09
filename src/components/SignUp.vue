<template>
  <div class="signup-page">
    <div class="signup-card">
      <div class="brand">
        <img class="logo" src="../assets/logo.svg" alt="App Logo">
        <h2>Create Account</h2>
        <p>Join us to start managing your restaurants</p>
      </div>

      <form @submit.prevent="mySignup" class="signup-form">
        <div class="input-container">
          <label>Full Name</label>
          <input 
            type="text" 
            v-model="name" 
            placeholder="e.g. Alex Johnson"
            class="prime-input"
          >
        </div>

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
            placeholder="Create a strong password"
            class="prime-input"
          >
        </div>

        <button type="submit" class="signup-btn">Get Started</button>
      </form>

      <div class="footer">
        <span>Already have an account?</span>
        <router-link to="/login" class="login-link">Sign In</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'SignUp',
  data() {
    return {
      name: '',
      email: '',
      password: '',
    }
  },
  methods: {
    async mySignup() {
      if (!this.name || !this.email || !this.password) {
        alert("Please fill in all fields to continue");
        return;
      }

      try {
        let userResult = await axios.post('http://localhost:3000/user', {
          name: this.name,
          email: this.email,
          password: this.password
        });

        if (userResult.status == 201) {
          localStorage.setItem("user-info", JSON.stringify(userResult.data));
          // Pro UI Tip: Redirect to Home directly since they just "logged in" by signing up
          this.$router.push({ name: "Home" });
        }
      } catch (error) {
        console.error("Signup failed:", error);
        alert("Something went wrong. Please try again.");
      }
    }
  },
  mounted() {
    // If user is already logged in, don't show the signup page, send them home
    let user = localStorage.getItem('user-info');
    if (user) {
      this.$router.push({ name: 'Home' });
    }
  }
}
</script>

<style scoped>
.signup-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8fafc; /* Same as login for consistency */
}

.signup-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.brand {
  margin-bottom: 25px;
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

.signup-form {
  text-align: left;
}

.input-container {
  margin-bottom: 18px;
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
  transition: all 0.2s ease;
}

.prime-input:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.signup-btn {
  width: 100%;
  padding: 14px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition:  0.2s;
  margin-top: 10px;
}

.signup-btn:hover {
  background-color: #38a169;
}

.footer {
  margin-top: 25px;
  font-size: 0.9rem;
  color: #64748b;
}

.login-link {
  color: #42b983;
  text-decoration: none;
  font-weight: 600;
  margin-left: 5px;
}

.login-link:hover {
  text-decoration: underline;
}
</style>