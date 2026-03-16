<script setup>
import { onMounted, ref } from 'vue'

const pageMarkup = ref('')

onMounted(async () => {
  const response = await fetch(`${import.meta.env.BASE_URL}momoney-fragment.html`)
  pageMarkup.value = await response.text()
})
</script>

<template>
  <div class="momoney-page" v-html="pageMarkup"></div>
</template>
