<template>
  <Header />
  <div class="home-container">
    <div class="dashboard-header">
      <div class="welcome-text">
        <h1>Welcome, <span>{{ name }}</span></h1>
        <p>You have {{ restaurant.length }} restaurants in your directory.</p>
      </div>
      
      <div class="search-box">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Search by name or address..."
        />
        <router-link to="/add" class="add-shortcut">Add New +</router-link>
      </div>
    </div>

    <div class="table-wrapper">
      <div v-if="loading" class="loader">Loading your data...</div>
      
      <table v-else>
        <thead>
          <tr>
            <th>Restaurant Name</th>
            <th>Contact</th>
            <th>Address</th>
            <th colspan="2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredRestaurants" :key="item.id">
            <td class="bold-text">{{ item.name }}</td>
            <td>{{ item.contact }}</td>
            <td>{{ item.address }}</td>
            <td>
              <router-link :to="'/update/'+item.id" class="edit-btn">Edit</router-link>
            </td>
            <td>
              <button @click="myDelete(item.id)" class="delete-btn">Delete</button>
            </td>
          </tr>
          
          <tr v-if="filteredRestaurants.length === 0">
            <td colspan="6" class="no-results">
              No restaurants found matching "{{ searchQuery }}"
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Header from './Header.vue';

export default {
  name: 'Home',
  components: { Header },
  data() {
    return {
      name: '',
      restaurant: [],
      searchQuery: '', // New property for power search
      loading: true    // Loading state for UX
    }
  },
  computed: {
    // POWER FEATURE: Real-time filtering without calling the API again
    filteredRestaurants() {
      return this.restaurant.filter(item => {
        return item.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
               item.address.toLowerCase().includes(this.searchQuery.toLowerCase());
      });
    }
  },
  methods: {
    async myDelete(id) {
      if (confirm("Are you sure? This action cannot be undone.")) {
        let result = await axios.delete('http://localhost:3000/restaurant/' + id);
        if (result.status == 200) {
          this.restaurant = this.restaurant.filter(item => item.id !== id);
        }
      }
    },
    async loadData() {
      this.loading = true;
      let user = localStorage.getItem('user-info');
      if (!user) {
        this.$router.push({ name: 'SignUp' });
        return;
      }
      this.name = JSON.parse(user).name;
      try {
        let result = await axios.get('http://localhost:3000/restaurant');
        this.restaurant = result.data;
      } finally {
        this.loading = false;
      }
    }
  },
  async mounted() {
    this.loadData();
  }
}
</script>

<style scoped>
.home-container {
  padding: 20px 50px;
  max-width: 1300px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 30px;
}

h1 span { color: #42b983; }
p { color: #666; margin-top: 5px; }

.search-box {
  display: flex;
  gap: 15px;
}

.search-box input {
  padding: 10px 15px;
  width: 300px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;
}

.search-box input:focus { border-color: #42b983; }

.add-shortcut {
  background-color: #42b983;
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
}

.table-wrapper {
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background-color: #f8f9fa;
  padding: 15px;
  text-align: left;
  border-bottom: 2px solid #eee;
  color: #333;
}

td {
  padding: 15px;
  border-bottom: 1px solid #eee;
}

tr:hover { background-color: #fcfcfc; }

.id-tag { color: #999; font-weight: bold; }
.bold-text { font-weight: 600; color: #2c3e50; }

.edit-btn {
  color: #3498db;
  text-decoration: none;
  font-weight: bold;
}

.delete-btn {
  background: none;
  border: none;
  color: #e74c3c;
  font-weight: bold;
  cursor: pointer;
}

.loader, .no-results {
  padding: 50px;
  text-align: center;
  color: #999;
}
</style>