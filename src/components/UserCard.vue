<script setup>
const props = defineProps({
  user:Object
})
</script>
<template>
  <div v-if="props.user" class="card">
    <h3>{{props.user.title}}</h3>
    <p>{{props.user.body}}</p>
  </div>
</template>

<style scoped>
.card{
  margin-top: 16px;
  padding: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
</style>