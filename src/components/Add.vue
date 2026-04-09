<template>
  <Header />
  <div class="form-container">
    <div class="card">
      <h2>Add New Restaurant</h2>
      <form @submit.prevent="addRestaurant">
        <div class="input-group">
          <input type="text" id="name" required v-model="restaurant.name" placeholder=" ">
          <label for="name">Restaurant Name</label>
        </div>

        <div class="input-group">
          <input type="text" id="contact" required v-model="restaurant.contact" placeholder=" ">
          <label for="contact">Contact Number</label>
        </div>

        <div class="input-group">
          <input type="text" id="address" required v-model="restaurant.address" placeholder=" ">
          <label for="address">Full Address</label>
        </div>

        <button type="submit" class="submit-btn">Save Restaurant</button>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Header from './Header.vue';

export default {
  name: 'Add',
  components: { Header },
  data() {
    return {
      restaurant: {
        name: '',
        contact: '',
        address: ''
      }
    }
  },
  methods: {
    async addRestaurant() {
      // Logic for adding restaurant
      try {
        const result = await axios.post('http://localhost:3000/restaurant', this.restaurant);
        if (result.status === 201) {
          alert('Success! Restaurant added.');
          // Reset form
          this.restaurant = { name: '', contact: '', address: '' };
        }
      } catch (error) {
        console.error("Error adding restaurant:", error);
      }
    }
  },
}
</script>

<style scoped>
.form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  background: #f4f7f6;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
}

.input-group {
  position: relative;
  margin-bottom: 1.5rem;
}

.input-group input {
  width: 100%;
  padding: 12px 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  font-size: 1rem;
  transition: 0.3s;
  box-sizing: border-box;
}

/* Floating Label Animation */
.input-group label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
  transition: 0.3s;
}

.input-group input:focus,
.input-group input:not(:placeholder-shown) {
  border-color: #42b983;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -10px;
  left: 8px;
  font-size: 0.8rem;
  background: white;
  padding: 0 5px;
  color: #42b983;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s ease;
}

.submit-btn:hover {
  background-color: #369a6d;
}
</style>