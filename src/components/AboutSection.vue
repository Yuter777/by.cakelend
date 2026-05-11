<template>
  <section id="about" class="relative py-28 lg:py-40 overflow-hidden">
    <!-- Background blobs -->
    <div class="blob w-[500px] h-[500px] bg-rose-100 top-[-80px] left-[-120px]" />
    <div class="blob w-[400px] h-[400px] bg-amber-50 bottom-0 right-[-80px]" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Section label -->
      <div class="flex items-center gap-3 mb-6 reveal">
        <div class="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-rose-300" />
        <span class="font-sans text-xs tracking-widest uppercase text-rose-400 font-medium">Biz haqimizda</span>
        <div class="h-px w-8 bg-rose-300" />
      </div>

      <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <!-- Visual -->
        <div class="relative reveal" data-delay="100">
          <!-- Main image placeholder -->
          <div class="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50 shadow-premium">
            <!-- Decorative circles -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="relative">
                <div class="w-64 h-64 rounded-full bg-gradient-to-br from-pink-200/60 to-rose-300/40 absolute -top-8 -left-8 animate-float-slow" />
                <div class="w-48 h-48 rounded-full bg-gradient-to-br from-amber-100/60 to-rose-200/40 absolute top-16 left-16 animate-float" style="animation-delay:1s" />
                <CakeIllustration :size="240" class="relative z-10" />
              </div>
            </div>

            <!-- Corner decoration -->
            <div class="absolute top-6 left-6 glass rounded-2xl px-4 py-3 shadow-glass">
              <p class="font-display text-2xl font-medium text-rose-800">500+</p>
              <p class="font-sans text-[11px] text-rose-500">Bajarilgan buyurtma</p>
            </div>
            <div class="absolute bottom-6 right-6 glass rounded-2xl px-4 py-3 shadow-glass">
              <p class="font-display text-2xl font-medium text-rose-800">3+</p>
              <p class="font-sans text-[11px] text-rose-500">Yillik tajriba</p>
            </div>
          </div>

          <!-- Floating badge -->
          <div class="absolute -right-4 lg:-right-8 top-1/3 glass rounded-2xl p-4 shadow-glass-lg animate-float" style="animation-delay:.7s">
            <div class="text-3xl mb-1">🌸</div>
            <p class="font-sans text-xs font-medium text-rose-700 max-w-[80px] leading-snug">Premium handmade</p>
          </div>
        </div>

        <!-- Text block -->
        <div>
          <h2 class="font-display text-4xl lg:text-5xl xl:text-6xl leading-tight text-rose-950 mb-8 reveal" data-delay="150"
              style="font-weight:400;">
            Har bir shirinlik —<br />
            <span class="text-gradient-dark">qalb mehri</span>
          </h2>

          <div class="space-y-5 reveal" data-delay="250">
            <p class="font-sans text-base lg:text-lg text-rose-900/65 leading-relaxed">
              <strong class="text-rose-800 font-medium">BY_CAKELEND</strong> — bu faqat shirinliklar emas, bu his-tuyg'ular tili.
              Biz har bir buyurtmaga indiviual yondashib, sizning tasavvuringizni real asarga aylantiramiz.
            </p>
            <p class="font-sans text-base lg:text-lg text-rose-900/65 leading-relaxed">
              Frantsiya va Yaponiyaning eng zamonaviy konditerlik an'analaridan ilhom olib,
              faqat premium ingredientlardan foydalanamiz. Har bir tort dizayni — unikal va takrorlanmas.
            </p>
            <p class="font-sans text-base lg:text-lg text-rose-900/65 leading-relaxed">
              Tug'ilgan kunlar, to'ylar, yubileylar yoki oddiy xursandchilik — biz uchun har bir bayram muhim.
            </p>
          </div>

          <!-- Feature pills -->
          <div class="flex flex-wrap gap-3 mt-10 reveal" data-delay="350">
            <span v-for="tag in tags" :key="tag"
              class="glass rounded-full px-5 py-2 text-sm font-medium text-rose-700 border border-pink-200/60 hover:border-rose-300 hover:bg-rose-50/40 transition-all duration-300">
              {{ tag }}
            </span>
          </div>

          <!-- CTA -->
          <a href="#contact" class="btn-primary mt-10 inline-flex reveal" data-delay="450">
            Biz bilan bog'lanish
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import CakeIllustration from '@/components/CakeIllustration.vue'

const tags = [
  '✨ Handmade',
  '🌿 Premium ingredients',
  '🎨 Custom design',
  '📦 Gift packaging',
  '🚀 Fast delivery',
]
</script>
