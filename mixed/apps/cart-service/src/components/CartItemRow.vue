<template>
  <div class="flex items-center gap-4 py-4 border-b border-gray-100">
    <div class="text-3xl w-12 text-center">{{ item.product.image }}</div>
    <div class="flex-1 min-w-0">
      <h4 class="font-semibold text-[#1a1a2e] text-sm m-0">{{ item.product.name }}</h4>
      <p class="text-gray-400 text-xs m-0">${{ item.product.price.toFixed(2) }} each</p>
    </div>
    <div class="flex items-center gap-2">
      <button
        @click="updateQty(item.product.id, item.quantity - 1)"
        class="w-7 h-7 rounded border border-gray-300 bg-white text-gray-600 cursor-pointer hover:bg-gray-100 flex items-center justify-center text-sm"
      >-</button>
      <span class="w-8 text-center text-sm font-medium">{{ item.quantity }}</span>
      <button
        @click="updateQty(item.product.id, item.quantity + 1)"
        class="w-7 h-7 rounded border border-gray-300 bg-white text-gray-600 cursor-pointer hover:bg-gray-100 flex items-center justify-center text-sm"
      >+</button>
    </div>
    <div class="text-right min-w-[70px]">
      <span class="font-bold text-[#1a1a2e]">${{ (item.product.price * item.quantity).toFixed(2) }}</span>
    </div>
    <button
      @click="remove(item.product.id)"
      class="text-red-400 hover:text-red-600 bg-transparent border-none cursor-pointer text-lg"
      title="Remove"
    >&times;</button>
  </div>
</template>

<script setup lang="ts">
import type { CartItem } from "shared";
import { removeItem, updateQuantity } from "../store/cart-store";

defineProps<{ item: CartItem }>();

function updateQty(productId: number, quantity: number) {
  updateQuantity(productId, quantity);
}

function remove(productId: number) {
  removeItem(productId);
}
</script>
