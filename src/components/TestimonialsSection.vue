<template>
  <section id="testimonials" class="relative py-28 lg:py-40 overflow-hidden">
    <div class="blob w-[500px] h-[500px] bg-pink-100 top-0 right-[-150px]" />
    <div class="blob w-[350px] h-[350px] bg-rose-100 bottom-0 left-[-80px]" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div class="text-center mb-20">
        <div class="inline-flex items-center gap-3 mb-6 reveal">
          <div class="h-px w-8 bg-rose-300" />
          <span class="font-sans text-xs tracking-widest uppercase text-rose-400 font-medium">Mijozlar fikri</span>
          <div class="h-px w-8 bg-rose-300" />
        </div>
        <h2 class="font-display text-4xl lg:text-5xl xl:text-6xl text-rose-950 leading-tight reveal" data-delay="100"
            style="font-weight:400;">
          Ular bizni<br />
          <em class="text-gradient not-italic">tanlashdi</em>
        </h2>
      </div>

      <!-- Testimonials slider -->
      <div class="relative overflow-hidden reveal" data-delay="150">
        <div
          ref="trackRef"
          class="flex gap-6 transition-transform duration-700 ease-in-out"
          :style="{ transform: `translateX(-${current * slideWidth}px)` }"
        >
          <div
            v-for="(review, i) in reviews"
            :key="review.id"
            class="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <div class="glass rounded-3xl p-8 border border-pink-100/60 h-full flex flex-col">
              <!-- Stars -->
              <div class="flex items-center gap-1 mb-5">
                <svg v-for="s in 5" :key="s" class="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>

              <!-- Quote -->
              <blockquote class="font-display text-lg text-rose-900 leading-relaxed flex-1 mb-6" style="font-weight:400; font-style:italic;">
                "{{ review.text }}"
              </blockquote>

              <!-- Author -->
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-full flex items-center justify-center text-lg shadow-sm"
                     :style="{ background: review.avatarBg }">
                  {{ review.avatar }}
                </div>
                <div>
                  <p class="font-sans text-sm font-semibold text-rose-900">{{ review.name }}</p>
                  <p class="font-sans text-xs text-rose-400">{{ review.role }}</p>
                </div>
                <div class="ml-auto">
                  <span class="glass rounded-full px-3 py-1 text-[10px] font-medium text-rose-600 border border-pink-200/60">
                    {{ review.cake }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="flex items-center justify-center gap-4 mt-10">
        <button
          @click="prev"
          class="w-11 h-11 rounded-full glass border border-pink-200/60 flex items-center justify-center transition-all duration-300 hover:border-rose-300 hover:bg-rose-50/40 text-rose-700"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <div class="flex gap-2">
          <button
            v-for="(_, i) in dotCount"
            :key="i"
            @click="goTo(i)"
            class="rounded-full transition-all duration-300"
            :class="current === i ? 'w-8 h-2 bg-rose-400' : 'w-2 h-2 bg-rose-200 hover:bg-rose-300'"
          />
        </div>

        <button
          @click="next"
          class="w-11 h-11 rounded-full glass border border-pink-200/60 flex items-center justify-center transition-all duration-300 hover:border-rose-300 hover:bg-rose-50/40 text-rose-700"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const trackRef  = ref(null)
const current   = ref(0)
const perView   = ref(3)

const reviews = [
  {
    id: 1,
    text: 'To\'y toritim hayotimda ko\'rgan eng chiroyli tortim edi! Hamma mehmonlar hayron qoldi. BY_CAKELEND dan minnatdorman!',
    name: 'Malika Yusupova',
    role: 'Kelin 💍',
    avatar: '👰',
    avatarBg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
    cake: 'Wedding Cake',
  },
  {
    id: 2,
    text: 'Qizimning tug\'ilgan kuniga bento cake buyurtma qildim. Dizayn orzuimdan ham chiroyliroq chiqdi!',
    name: 'Nodira Karimova',
    role: 'Ona 🌸',
    avatar: '👩',
    avatarBg: 'linear-gradient(135deg, #fff7ed, #fce7f3)',
    cake: 'Bento Cake',
  },
  {
    id: 3,
    text: 'Premium sifat, juda mazali va ko\'rinishi ham ajoyib. Endi faqat shulardan buyurtma beraman!',
    name: 'Aziz Mirzayev',
    role: 'Doimiy mijoz ⭐',
    avatar: '👨',
    avatarBg: 'linear-gradient(135deg, #f0fdf4, #fce7f3)',
    cake: 'Custom Cake',
  },
  {
    id: 4,
    text: 'Korparativ tadbirimiz uchun 50 ta kapkeyk buyurtma qildik. Hammasi o\'z vaqtida, juda chiroyli va mazali keldi.',
    name: 'Dilorom Rahimova',
    role: 'PR Manager 💼',
    avatar: '👩‍💼',
    avatarBg: 'linear-gradient(135deg, #fdf4ff, #fce7f3)',
    cake: 'Cupcake Set',
  },
  {
    id: 5,
    text: 'Gift box sovg\'a qildim — olgan odam bir hafta gapirmadi, shu qadar yoqib ketdi! Tavsiya qilaman.',
    name: 'Sardor Toshmatov',
    role: 'Mijoz 🎁',
    avatar: '👦',
    avatarBg: 'linear-gradient(135deg, #fef3c7, #fce7f3)',
    cake: 'Gift Box',
  },
  {
    id: 6,
    text: 'Parijdan ham chiroyli tortlar! Menimcha bu Toshkentdagi eng professional konditer. Barakalla!',
    name: 'Munira Hasanova',
    role: 'Food Blogger 📸',
    avatar: '👩‍🎨',
    avatarBg: 'linear-gradient(135deg, #fce7f3, #e0f2fe)',
    cake: 'Custom Cake',
  },
]

const slideWidth = computed(() => {
  if (typeof window === 'undefined') return 400
  const gap = 24
  if (window.innerWidth >= 1024) return (window.innerWidth * 0.8 / 3) + gap / 3
  if (window.innerWidth >= 768)  return (window.innerWidth * 0.85 / 2) + gap / 2
  return window.innerWidth * 0.88
})

const dotCount = computed(() => {
  if (typeof window === 'undefined') return 4
  if (window.innerWidth >= 1024) return Math.ceil(reviews.length / 3)
  if (window.innerWidth >= 768)  return Math.ceil(reviews.length / 2)
  return reviews.length
})

let autoTimer = null

function next() {
  current.value = (current.value + 1) % dotCount.value
}
function prev() {
  current.value = (current.value - 1 + dotCount.value) % dotCount.value
}
function goTo(i) {
  current.value = i
}

onMounted(() => {
  autoTimer = setInterval(next, 4500)
})
onUnmounted(() => {
  clearInterval(autoTimer)
})
</script>
