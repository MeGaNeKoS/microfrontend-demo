<template>
  <div style="padding: 2rem;">
    <h1>Cart Service (Vue 3) - Standalone</h1>
    <div style="background: #1a1a2e; padding: 1rem; border-radius: 8px; margin-bottom: 2rem;">
      <MiniCart />
    </div>
    <CartPage />
  </div>
</template>

<script setup lang="ts">
import CartPage from "./components/CartPage.vue";
import MiniCart from "./components/MiniCart.vue";
</script>
