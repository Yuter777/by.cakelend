<template>
  <section id="products" class="relative py-28 lg:py-40 overflow-hidden">
    <!-- Subtle gradient bg -->
    <div class="absolute inset-0 bg-gradient-to-b from-rose-50/0 via-pink-50/40 to-rose-50/0 pointer-events-none" />
    <div class="blob w-[450px] h-[450px] bg-pink-100 top-0 right-[-100px]" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div class="text-center mb-20">
        <div class="inline-flex items-center gap-3 mb-6 reveal">
          <div class="h-px w-8 bg-rose-300" />
          <span class="font-sans text-xs tracking-widest uppercase text-rose-400 font-medium">Bizning mahsulotlar</span>
          <div class="h-px w-8 bg-rose-300" />
        </div>
        <h2 class="font-display text-4xl lg:text-5xl xl:text-6xl text-rose-950 leading-tight reveal" data-delay="100"
            style="font-weight:400;">
          Har bir tatb uchun<br />
          <em class="text-gradient not-italic">alohida shirinlik</em>
        </h2>
        <p class="font-sans text-base lg:text-lg text-rose-900/55 mt-5 max-w-xl mx-auto reveal" data-delay="200">
          Maxsus buyurtmadan oddiy sovg'agacha — barcha shirinliklarimiz qo'l mehnati va premium materiallardan yaratilgan.
        </p>
      </div>

      <!-- Product grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="(product, i) in products"
          :key="product.id"
          :product="product"
          :index="i"
        />
      </div>

      <!-- Large feature card -->
      <div class="mt-8 grid lg:grid-cols-5 gap-6">
        <div class="lg:col-span-3 reveal" data-delay="100">
          <div
            class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-rose-800 to-pink-900 p-8 lg:p-12 h-full min-h-[300px] flex flex-col justify-end"
            style="background-image: radial-gradient(ellipse at top right, rgba(244,114,182,0.3) 0%, transparent 60%), radial-gradient(ellipse at bottom left, rgba(201,149,106,0.2) 0%, transparent 60%);"
          >
            <!-- Stars -->
            <div class="absolute top-6 right-8 text-2xl opacity-50">✦</div>
            <div class="absolute top-16 right-16 text-sm opacity-30">✦</div>

            <div class="glass-dark rounded-2xl p-6 max-w-sm">
              <p class="font-display text-3xl text-white mb-2" style="font-weight:400;">Праздничный торт</p>
              <p class="font-sans text-sm text-pink-200/70 leading-relaxed">
                Специальные торты для особых моментов. Уникальный дизайн, отборные ингредиенты.
              </p>
              <a href="#contact" class="btn-primary mt-5 text-sm inline-flex">
                Buyurtma berish
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2 reveal" data-delay="200">
          <div class="glass rounded-3xl p-8 h-full flex flex-col justify-between border border-pink-100/60 shadow-glass">
            <div>
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-200 to-pink-300 flex items-center justify-center mb-6 text-2xl">
                🎁
              </div>
              <h3 class="font-display text-2xl text-rose-900 mb-3" style="font-weight:400;">Sweet Gift Boxes</h3>
              <p class="font-sans text-sm text-rose-900/60 leading-relaxed">
                Sevimli insonlaringizni xursand qiling. Bizning premium sovg'a qutichalari har qanday bayramni unutilmas qiladi.
              </p>
            </div>
            <div class="mt-8 flex items-center justify-between">
              <div>
                <p class="font-sans text-xs text-rose-400 mb-1">Narxdan boshlab</p>
                <p class="font-display text-2xl text-rose-800">50 000 so'm</p>
              </div>
              <a href="#contact" class="btn-outline text-sm">Buyurtma</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import ProductCard from '@/components/ProductCard.vue'

const products = [
  {
    id: 1,
    emoji: '🎂',
    title: 'Custom Cakes',
    subtitle: 'Maxsus dizaynli tortlar',
    desc: 'Har qanday tema va uslubda tayyorlanadi. To\'y, tug\'ilgan kun yoki bayram uchun.',
    tag: 'Most Popular',
    gradient: 'from-pink-100 to-rose-50',
    price: 'dan 150 000',
  },
  {
    id: 2,
    emoji: '🎀',
    title: 'Bento Cakes',
    subtitle: 'Mini premium keklar',
    desc: 'Koreya stilidagi chiroyli mini tortlar. Individual sovg\'a uchun ideal.',
    tag: 'Trending',
    gradient: 'from-rose-100 to-pink-50',
    price: 'dan 80 000',
  },
  {
    id: 3,
    emoji: '🧁',
    title: 'Cupcakes',
    subtitle: 'Nafis kapkeyklar',
    desc: 'Set yoki yakka tartibda. Har biri qo\'l bilan bezatilgan premium kapkeyklar.',
    tag: 'Best Value',
    gradient: 'from-amber-50 to-rose-50',
    price: 'dan 25 000',
  },
  {
    id: 4,
    emoji: '🍬',
    title: 'Desserts',
    subtitle: 'Shirin taomlar',
    desc: 'Macaron, trüffel, panna cotta va boshqa premium desertlar kolektsiyasi.',
    tag: 'New',
    gradient: 'from-pink-50 to-rose-100',
    price: 'dan 40 000',
  },
]
</script>
