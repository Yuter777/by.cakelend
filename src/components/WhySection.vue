<template>
  <section id="why" class="relative py-28 lg:py-40 overflow-hidden">
    <!-- Dark gradient bg -->
    <div class="absolute inset-0 bg-gradient-to-br from-rose-950 via-pink-900 to-rose-900 pointer-events-none" />
    <div class="absolute inset-0 pointer-events-none"
         style="background: radial-gradient(ellipse at 80% 20%, rgba(244,114,182,0.18) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(201,149,106,0.15) 0%, transparent 60%)" />

    <!-- Floating orbs -->
    <div class="blob w-64 h-64 bg-pink-400 top-[-50px] right-[10%]" style="opacity:.1" />
    <div class="blob w-48 h-48 bg-rose-300 bottom-[-30px] left-[5%]"  style="opacity:.1" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div class="text-center mb-20">
        <div class="inline-flex items-center gap-3 mb-6 reveal">
          <div class="h-px w-8 bg-rose-400/50" />
          <span class="font-sans text-xs tracking-widest uppercase text-rose-300/70 font-medium">Nima uchun biz</span>
          <div class="h-px w-8 bg-rose-400/50" />
        </div>
        <h2 class="font-display text-4xl lg:text-5xl xl:text-6xl text-white leading-tight reveal" data-delay="100"
            style="font-weight:400;">
          Sizning bayramingiz —<br />
          <em class="text-gradient not-italic">bizning mas'uliyatimiz</em>
        </h2>
      </div>

      <!-- Feature grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          v-for="(feat, i) in features"
          :key="feat.id"
          :feature="feat"
          :index="i"
        />
      </div>

      <!-- Stats row -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="glass-dark rounded-2xl p-6 text-center reveal border border-white/10"
        >
          <p class="font-display text-4xl text-white mb-2" style="font-weight:300;">{{ stat.value }}</p>
          <p class="font-sans text-sm text-pink-200/60">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import FeatureCard from '@/components/FeatureCard.vue'

const features = [
  {
    id: 1,
    icon: '✋',
    title: 'Qo\'lda ishlangan',
    desc: 'Har bir shirinlik usta qo\'llari bilan individual tayyorlanadi. Hech qanday sanoat standartlari yo\'q.',
  },
  {
    id: 2,
    icon: '🌿',
    title: 'Premium ingredientlar',
    desc: 'Faqat eng sifatli va tabiiy mahsulotlar — Belgiya shokoladi, Frantsiya kremi, toza naturel ekstraktlar.',
  },
  {
    id: 3,
    icon: '🎨',
    title: 'Unikal dizayn',
    desc: 'Har bir tort sizning orzuingizga mos yaratiladi. Biz har qanday ideyani reallikka aylantiramiz.',
  },
  {
    id: 4,
    icon: '🚀',
    title: 'O\'z vaqtida yetkazish',
    desc: 'Buyurtmalarimiz har doim o\'z vaqtida tayyor bo\'ladi va ehtiyotkorlik bilan yetkaziladi.',
  },
  {
    id: 5,
    icon: '📦',
    title: 'Premium qadoqlash',
    desc: 'Har bir mahsulot maxsus premium qutilarda chiroyli bezatilgan holda taqdim etiladi.',
  },
  {
    id: 6,
    icon: '💌',
    title: 'Shaxsiy yondashuv',
    desc: 'Har bir mijoz uchun alohida e\'tibor. Sizning xohishingiz va bayramingiz biz uchun ustuvor.',
  },
]

const stats = [
  { value: '500+', label: 'Bajarilgan buyurtma' },
  { value: '3+',   label: 'Yil tajriba' },
  { value: '99%',  label: 'Mamnun mijozlar' },
  { value: '24h',  label: 'Javob vaqti' },
]
</script>
