
<script setup>
const props = defineProps({disabled:Boolean, loading: Boolean})
const emit = defineEmits(["click"])
</script>
<template>
  <button @click="emit('click')" :disabled="props.disabled">{{ props.loading ? 'Loading...' : 'Get data' }} </button>

</template>
<style></style>