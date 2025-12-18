<template> 
    <div>
      <web-header></web-header>
      <router-view></router-view>
      <web-footer></web-footer>

    </div>
  </template> 
  <script> 
  import WebHeader from './components/navigation/WebHeader.vue';
  import WebFooter from './components/footer/WebFooter.vue';
  export default {
    components:{
      WebHeader,
      WebFooter,
    }
  }
  </script> 
  <style scoped>
      *{
    background-color: #F5F5F5;
  }
</style>