<template>
  <!-- <testing-export-default/> -->
  <router-view/>
</template>
<script>
import { RouterView } from 'vue-router';
import SignUp from './components/SignUp.vue';
import TestingExportDefault from './components/TestingExportDefault.vue';
import Header from './components/Header.vue';
export default{
  name : 'App',
}
</script>

<style scoped>

/* Login */
header{
    width: auto;
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.prime{
    background-color: aqua;
    padding: 20px;
    border-radius: 3px;
}
@media screen and (min-width : 1024px) {
    .prime{
        width: fit-content;
    }
}
/* Sign Up */
header{
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 20px;
    background-color: aqua;
    border-radius: 5px;
}
.link{
    text-decoration:underline;
    color: blue;
}
@media screen and (min-width : 1024px){
    .primeSignUp{
        width:  fit-content;
    }
}
    
</style>