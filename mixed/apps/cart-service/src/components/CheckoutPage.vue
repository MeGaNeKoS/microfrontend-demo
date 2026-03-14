<template>
  <div>
    <!-- Success view -->
    <div v-if="orderPlaced" class="text-center py-16">
      <div class="text-6xl mb-4">&#10004;</div>
      <h1 class="text-2xl font-bold text-[#1a1a2e] mb-2">Order Confirmed!</h1>
      <p class="text-gray-500 mb-1">Thank you for your purchase.</p>
      <p class="text-gray-400 text-sm mb-6">Order number: <span class="font-semibold text-[#1a1a2e]">{{ orderNumber }}</span></p>
      <button
        @click="goToProducts"
        class="bg-[#e94560] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none"
      >
        Continue Shopping
      </button>
    </div>

    <!-- Checkout form -->
    <div v-else>
      <h1 class="text-2xl font-bold text-[#1a1a2e] mb-6">Checkout</h1>

      <div v-if="items.length === 0" class="text-center py-16">
        <p class="text-gray-400 text-lg mb-4">Your cart is empty</p>
        <button
          @click="goToProducts"
          class="bg-[#e94560] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none"
        >
          Browse Products
        </button>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left column: Forms -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Shipping form -->
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="text-lg font-bold text-[#1a1a2e] mb-4">Shipping Information</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  v-model="form.address"
                  type="text"
                  placeholder="Street address"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  v-model="form.city"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">State</label>
                <input
                  v-model="form.state"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                <input
                  v-model="form.zip"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input
                  v-model="form.country"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          <!-- Payment form -->
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="text-lg font-bold text-[#1a1a2e] mb-4">Payment Information</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input
                  v-model="form.card"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                <input
                  v-model="form.expiry"
                  type="text"
                  placeholder="MM/YY"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                <input
                  v-model="form.cvv"
                  type="text"
                  placeholder="123"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Right column: Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
            <h3 class="text-lg font-bold text-[#1a1a2e] mb-4">Order Summary</h3>

            <div class="space-y-3 mb-4">
              <div
                v-for="item in items"
                :key="item.product.id"
                class="flex items-center justify-between text-sm"
              >
                <div class="flex items-center gap-2 min-w-0 flex-1">
                  <span class="text-lg">{{ item.product.image }}</span>
                  <span class="text-gray-700 truncate">{{ item.product.name }}</span>
                  <span class="text-gray-400">&times;{{ item.quantity }}</span>
                </div>
                <span class="font-medium text-[#1a1a2e] ml-2">${{ (item.product.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-3 space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-gray-500 text-sm">Subtotal</span>
                <span class="text-[#1a1a2e] font-medium">${{ total.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-500 text-sm">Shipping</span>
                <span class="text-green-600 font-medium">Free</span>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-3 mt-3 mb-4">
              <div class="flex justify-between items-center">
                <span class="text-lg font-bold text-[#1a1a2e]">Total</span>
                <span class="text-lg font-bold text-[#1a1a2e]">${{ total.toFixed(2) }}</span>
              </div>
            </div>

            <button
              @click="placeOrder"
              class="w-full bg-[#e94560] text-white py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from "vue";
import { EventBus, type CartItem as CartItemType, isAuthenticated, getUser } from "shared";
import { getItems, getTotal, clearCart } from "../store/cart-store";

const items = ref<CartItemType[]>([]);
const total = ref(0);
const orderPlaced = ref(false);
const orderNumber = ref("");

const form = reactive({
  name: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "",
  card: "",
  expiry: "",
  cvv: "",
});

function refresh() {
  items.value = [...getItems()];
  total.value = getTotal();
}

function goToProducts() {
  EventBus.emit("navigate", { path: "/products" });
}

function placeOrder() {
  orderNumber.value = "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
  clearCart();
  orderPlaced.value = true;
}

let offCountChanged: (() => void) | null = null;

onMounted(() => {
  // Auth guard
  if (!isAuthenticated()) {
    EventBus.emit("navigate", { path: "/login" });
    return;
  }

  // Pre-fill name from user
  const user = getUser();
  if (user) {
    form.name = user.name;
  }

  refresh();
  offCountChanged = EventBus.on("cart:count-changed", refresh);
});

onUnmounted(() => {
  offCountChanged?.();
});
</script>
