
<script setup>
import {useRoute} from "vue-router"
import { computed } from "vue";
import { useStore } from "vuex";


import UserMenu from '../user/UserMenu.vue';
import ChangePassword from "../user/ChangePassword.vue";
import PersonalInfo from '../user/PersonalInfo.vue';
import TransactionHistory from '../user/TransactionHistory.vue';

const route = useRoute();
const store = useStore();

const component = {
    "personal-info": PersonalInfo,
    "change-password": ChangePassword,
    "transaction-history": TransactionHistory
}

const getRoute = computed(() => {
    return route.params.component
})

const userData = computed(() => {
    return store.state.auth.userLogin
})

</script>

<template>
    <div class="container-md my-5">
        <div class="row">
            <user-menu @change-component="$router.push(`/user/${$event}`)"></user-menu>
            <div class="col-lg-9">
                <component :is="component[getRoute]"></component>
                
            </div>
        </div>  
    </div>
</template>
<style scoped>
*{
    background-color: #F5F5F5;
  }
</style>
