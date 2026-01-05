


<script setup>
import Users from './components/Users.vue'
import UserCard from './components/UserCard.vue'
import {usePost} from "@/composables/usePost.js";

const {result,error,loading,loadData} = usePost();

</script>
<template>
<div>
  <Users @click="loadData" :disabled="loading" :loading="loading"/>
    <p v-if="loading">Loading...</p>
    <p v-if="error">{{error}}</p>
<UserCard v-for="post in result" :key="post.id" :user="post"/>

</div>


</template>
<style scoped>

</style>
