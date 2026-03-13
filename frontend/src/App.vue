<script setup lang="ts">
import FormularioMatricula from "./components/FormularioMatricula.vue";
</script>

<template>
  <main class="container">
    <FormularioMatricula />
  </main>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

body {
  font-family: "Inter", sans-serif;
  background-color: #0f172a;
  margin: 0;
  color: #f1f5f9;
}

#app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
}

.container {
  width: 100%;
  max-width: 480px;
  padding: 20px;
  box-sizing: border-box;
}
</style>
