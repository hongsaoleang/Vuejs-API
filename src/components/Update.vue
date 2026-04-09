<template>
  <Header />
  <div class="form-container">
    <div class="card">
      <div class="card-header">
        <h2>Update Restaurant</h2>
        <p>Modify the details for <strong>{{ restaurant.name || 'this establishment' }}</strong></p>
      </div>

      <form @submit.prevent="UpdateRestaurant">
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

        <div class="action-row">
          <button type="button" @click="$router.push({ name: 'Home' })" class="btn-cancel">Cancel</button>
          <button type="submit" class="btn-update">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Header from './Header.vue';

export default {
  name: 'Update',
  components: { Header },
  data() {
    return {
      id: null,
      restaurant: {
        name: '',
        contact: '',
        address: ''
      }
    }
  },
  async mounted() {
    this.id = this.$route.params.id;
    try {
      const res = await axios.get(`http://localhost:3000/restaurant/${this.id}`);
      // Cleaned up the fallbacks to prioritize standard naming
      this.restaurant = {
        name: res.data.name || '',
        contact: res.data.contact || '',
        address: res.data.address || ''
      };
    } catch (err) {
      console.error('Error fetching restaurant:', err);
    }
  },
  methods: {
    async UpdateRestaurant() {
      try {
        await axios.put(`http://localhost:3000/restaurant/${this.id}`, this.restaurant);
        alert('Restaurant updated successfully!');
        this.$router.push({ name: 'Home' });
      } catch (err) {
        console.error('Error updating restaurant:', err);
        alert('Update failed. Please try again.');
      }
    }
  }
}
</script>

<style scoped>
.form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  background: #f4f7f6;
}

.card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
}

.card-header {
  text-align: center;
  margin-bottom: 2rem;
}

h2 {
  color: #2c3e50;
  margin: 0;
}

p {
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-top: 5px;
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

.input-group label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
  transition: 0.3s;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -10px;
  left: 8px;
  font-size: 0.8rem;
  background: white;
  padding: 0 5px;
  color: #3498db;
}

.input-group input:focus {
  border-color: #3498db;
}

.action-row {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.btn-update {
  flex: 2;
  padding: 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn-update:hover {
  background-color: #2980b9;
}

.btn-cancel {
  flex: 1;
  padding: 12px;
  background-color: #ecf0f1;
  color: #7f8c8d;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn-cancel:hover {
  background-color: #dfe6e9;
  color: #2d3436;
}
</style>