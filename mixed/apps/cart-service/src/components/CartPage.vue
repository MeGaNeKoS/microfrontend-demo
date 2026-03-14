<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-[#1a1a2e] m-0">Shopping Cart</h1>
      <button
        v-if="items.length > 0"
        @click="handleClear"
        class="text-red-500 hover:text-red-700 bg-transparent border-none cursor-pointer text-sm font-medium"
      >
        Clear Cart
      </button>
    </div>

    <div v-if="items.length === 0" class="text-center py-16">
      <p class="text-5xl mb-4">🛒</p>
      <p class="text-gray-400 text-lg mb-4">Your cart is empty</p>
      <button
        @click="goToProducts"
        class="bg-[#e94560] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none"
      >
        Browse Products
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Cart items (left column) -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <CartItemRow v-for="item in items" :key="item.product.id" :item="item" />
        </div>
      </div>

      <!-- Order summary (right column, sticky) -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
          <h3 class="text-lg font-bold text-[#1a1a2e] mb-4">Order Summary</h3>

          <div class="flex justify-between items-center mb-2">
            <span class="text-gray-500">Items ({{ count }})</span>
            <span class="text-[#1a1a2e] font-medium">${{ total.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between items-center mb-4">
            <span class="text-gray-500">Shipping</span>
            <span class="text-green-600 font-medium">Free</span>
          </div>

          <div class="border-t border-gray-200 pt-4 mb-4">
            <div class="flex justify-between items-center">
              <span class="text-lg font-bold text-[#1a1a2e]">Total</span>
              <span class="text-lg font-bold text-[#1a1a2e]">${{ total.toFixed(2) }}</span>
            </div>
          </div>

          <button
            @click="handleCheckout"
            class="w-full bg-[#e94560] text-white py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none mb-3"
          >
            Checkout
          </button>
          <button
            @click="goToProducts"
            class="w-full text-center text-sm text-gray-500 hover:text-gray-700 bg-transparent border-none cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { EventBus, type CartItem as CartItemType } from "shared";
import { getItems, getCount, getTotal, clearCart } from "../store/cart-store";
import { isAuthenticated } from "shared";
import CartItemRow from "./CartItemRow.vue";

const items = ref<CartItemType[]>([]);
const count = ref(0);
const total = ref(0);

function refresh() {
  items.value = [...getItems()];
  count.value = getCount();
  total.value = getTotal();
}

function goToProducts() {
  EventBus.emit("navigate", { path: "/products" });
}

function handleClear() {
  clearCart();
  refresh();
}

function handleCheckout() {
  if (!isAuthenticated()) {
    alert("Please sign in to checkout");
    EventBus.emit("navigate", { path: "/login" });
    return;
  }
  EventBus.emit("navigate", { path: "/checkout" });
}

let offCountChanged: (() => void) | null = null;
let offCartAdd: (() => void) | null = null;

onMounted(() => {
  refresh();
  offCountChanged = EventBus.on("cart:count-changed", refresh);
  offCartAdd = EventBus.on("cart:add", () => {
    setTimeout(refresh, 10);
  });
});

onUnmounted(() => {
  offCountChanged?.();
  offCartAdd?.();
});
</script>
