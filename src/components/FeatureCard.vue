<template>
  <div
    class="glass-dark rounded-3xl p-8 reveal group hover:border-pink-400/30 transition-all duration-500 border border-white/8"
    :data-delay="index * 80"
  >
    <!-- Icon -->
    <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
         style="background: rgba(244,114,182,0.12); border: 1px solid rgba(244,114,182,0.2);">
      {{ feature.icon }}
    </div>

    <h3 class="font-display text-xl text-white mb-3" style="font-weight:400;">{{ feature.title }}</h3>
    <p class="font-sans text-sm text-pink-200/55 leading-relaxed">{{ feature.desc }}</p>

    <!-- Hover line -->
    <div class="mt-6 h-px w-0 group-hover:w-full bg-gradient-to-r from-pink-400 to-transparent transition-all duration-700" />
  </div>
</template>

<script setup>
defineProps({
  feature: Object,
  index: Number,
})
</script>
