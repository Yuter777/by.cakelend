<template>
  <div
    ref="cardRef"
    class="product-card glass rounded-3xl overflow-hidden border border-pink-100/60 cursor-pointer reveal group"
    :data-delay="index * 80"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <!-- Visual area -->
    <div
      class="relative aspect-square flex items-center justify-center overflow-hidden"
      :class="`bg-gradient-to-br ${product.gradient}`"
    >
      <!-- Background sparkle -->
      <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
           style="background: radial-gradient(circle at center, rgba(244,114,182,0.12) 0%, transparent 70%)" />

      <span class="text-7xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
        {{ product.emoji }}
      </span>

      <!-- Tag -->
      <div class="absolute top-4 left-4 glass rounded-full px-3 py-1">
        <span class="font-sans text-[10px] font-semibold tracking-wide text-rose-700 uppercase">{{ product.tag }}</span>
      </div>
    </div>

    <!-- Info -->
    <div class="p-6">
      <h3 class="font-display text-xl text-rose-950 mb-1" style="font-weight:500;">{{ product.title }}</h3>
      <p class="font-sans text-xs text-rose-400 font-medium tracking-wide mb-3">{{ product.subtitle }}</p>
      <p class="font-sans text-sm text-rose-900/60 leading-relaxed mb-5">{{ product.desc }}</p>

      <div class="flex items-center justify-between">
        <div>
          <p class="font-sans text-[10px] text-rose-400 mb-0.5">Narx</p>
          <p class="font-display text-lg text-rose-800">{{ product.price }} so'm</p>
        </div>
        <a
          href="#contact"
          class="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-rose transition-all duration-300 hover:scale-110 hover:shadow-rose-lg"
        >
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  product: Object,
  index: Number,
})

const cardRef = ref(null)

function onMouseMove(e) {
  const el   = cardRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const cx   = rect.left + rect.width  / 2
  const cy   = rect.top  + rect.height / 2
  const dx   = (e.clientX - cx) / (rect.width  / 2)
  const dy   = (e.clientY - cy) / (rect.height / 2)

  el.style.transform = `perspective(700px) rotateY(${dx * 7}deg) rotateX(${-dy * 5}deg) scale3d(1.02,1.02,1.02)`
  el.style.boxShadow = `${dx * -12}px ${dy * -10}px 40px rgba(244,114,182,0.18)`
}

function onMouseLeave() {
  const el = cardRef.value
  if (!el) return
  el.style.transform = ''
  el.style.boxShadow = ''
}
</script>

<style scoped>
.product-card {
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
</style>
