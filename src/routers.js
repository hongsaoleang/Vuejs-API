import { createRouter, createWebHistory } from "vue-router";
import Home from "./components/Home.vue";
import SignUp from "./components/SignUp.vue";
import Login from "./components/Login.vue";
import Add from "./components/Add.vue";
import Update from "./components/Update.vue";

const routes = [
  {
    name: "Home",
    component: Home,
    path: "/",
    meta: { requiresAuth: true } 
  },
  {
    name: "SignUp",
    component: SignUp,
    path: "/sign-up",
    meta: { guestOnly: true } 
  },
  {
    name: "Login",
    component: Login,
    path: "/login",
    meta: { guestOnly: true }
  },
  {
    name: "Add",
    component: Add,
    path: "/add",
    meta: { requiresAuth: true }
  },
  {
    name: "Update",
    component: Update,
    path: "/update/:id",
    meta: { requiresAuth: true }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

/**
 * Global Navigation Guard
 * This runs before every single route change.
 */
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("user-info");

  // 1. If the route requires auth and user isn't logged in -> Send to Login
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: "Login" });
  } 
  // 2. If user is logged in and tries to go to Login/SignUp -> Send to Home
  else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: "Home" });
  } 
  // 3. Otherwise, let them through
  else {
    next();
  }
});

export default router;