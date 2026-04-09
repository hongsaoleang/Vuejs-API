<template>
  <div class="test-wrapper">
    <div class="profile-card">
      <div class="avatar">{{ name.charAt(0) }}</div>
      <div class="info">
        <h3>{{ name }}</h3>
        <p>{{ email }}</p>
        <p class="phone">{{ phone }}</p>
      </div>
    </div>

    <div class="calc-card">
      <span class="label">Current Value</span>
      <h2 class="display-number">{{ number }}</h2>
      
      <div class="button-grid">
        <button @click="decrease" class="btn btn-outline">−</button>
        <button @click="increase" class="btn btn-primary">+</button>
        <button @click="square" class="btn btn-secondary">x²</button>
        <button @click="backSquare" class="btn btn-secondary">√x</button>
      </div>
    </div>

    <div class="status-bar">
      <span>Computed Sum ({{ number2 }} + {{ number3 }}):</span>
      <strong>{{ total }}</strong>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Testing',
  data() {
    return {
      number: 0,
      number2: 1,
      number3: 2,
      name: 'Hong Saoleang',
      phone: '093779991',
      email: 'hongsaoleang@gmail.com'
    }
  },
  computed: {
    total() {
      return this.number2 + this.number3
    }
  },
  methods: {
    increase() { this.number++ },
    decrease() { this.number-- },
    square() { this.number = this.number * this.number },
    backSquare() { this.number = Math.sqrt(this.number) }
  }
}
</script>

<style scoped>
.test-wrapper {
  max-width: 400px;
  margin: 2rem auto;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Profile Card Styling */
.profile-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 15px;
  border-left: 5px solid aqua;
}

.avatar {
  width: 50px;
  height: 50px;
  background: aqua;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.info h3 { margin: 0; font-size: 1.1rem; }
.info p { margin: 2px 0; color: #666; font-size: 0.85rem; }

/* Calculator Card Styling */
.calc-card {
  background: #1e293b;
  color: white;
  padding: 25px;
  border-radius: 12px;
  text-align: center;
}

.display-number {
  font-size: 3rem;
  margin: 10px 0;
  font-weight: 700;
  color: aqua;
}

.label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.7;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 20px;
}

/* Button UI */
.btn {
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.btn-primary { background: aqua; color: #1e293b; }
.btn-primary:hover { background: #00e5e5; }

.btn-secondary { background: #334155; color: white; }
.btn-secondary:hover { background: #475569; }

.btn-outline { background: transparent; border: 1px solid #475569; color: white; }
.btn-outline:hover { background: #e53e3e; border-color: #e53e3e; }

/* Status Bar */
.status-bar {
  background: #f1f5f9;
  padding: 12px 20px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}
</style>