<template>
  <button
    @click="goToCart"
    class="relative bg-transparent border-none text-white cursor-pointer px-2 py-1 rounded hover:bg-white/10 transition-colors flex items-center gap-1"
  >
    <span class="text-lg">🛒</span>
    <span
      v-if="count > 0"
      class="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
    >
      {{ count > 99 ? '99+' : count }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { EventBus } from "shared";
import { getCount, initCartListeners } from "../store/cart-store";

const count = ref(getCount());

function goToCart() {
  EventBus.emit("navigate", { path: "/cart" });
}

let offCountChanged: (() => void) | null = null;
let offCartListeners: (() => void) | null = null;

onMounted(() => {
  count.value = getCount();
  offCountChanged = EventBus.on("cart:count-changed", ({ count: c }) => {
    count.value = c;
  });
  offCartListeners = initCartListeners();
});

onUnmounted(() => {
  offCountChanged?.();
  offCartListeners?.();
});
</script>
