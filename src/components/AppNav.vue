<template>
  <nav
    ref="navRef"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled ? 'nav-scrolled' : 'nav-top'"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="flex items-center justify-between h-20">

        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-pink-300 to-rose-500 flex items-center justify-center shadow-rose">
            <span class="text-white text-xs font-display font-medium">B</span>
          </div>
          <span class="font-display text-xl tracking-wider text-rose-900 group-hover:text-rose-600 transition-colors">
            BY_CAKELEND
          </span>
        </a>

        <!-- Desktop links -->
        <ul class="hidden lg:flex items-center gap-10">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="font-sans text-sm font-medium tracking-wide text-rose-900/70 hover:text-rose-600 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-rose-400 after:transition-all hover:after:w-full"
            >{{ link.label }}</a>
          </li>
        </ul>

        <!-- CTA -->
        <a
          href="#contact"
          class="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-gradient-to-r from-pink-400 to-rose-500 text-white shadow-rose hover:shadow-rose-lg hover:-translate-y-0.5"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          Buyurtma berish
        </a>

        <!-- Mobile menu toggle -->
        <button
          class="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          @click="mobileOpen = !mobileOpen"
          aria-label="Menu"
        >
          <span
            class="block h-0.5 w-6 bg-rose-700 transition-all duration-300 origin-center"
            :class="mobileOpen ? 'rotate-45 translate-y-2' : ''"
          />
          <span
            class="block h-0.5 w-6 bg-rose-700 transition-all duration-300"
            :class="mobileOpen ? 'opacity-0 scale-x-0' : ''"
          />
          <span
            class="block h-0.5 w-6 bg-rose-700 transition-all duration-300 origin-center"
            :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''"
          />
        </button>
      </div>
    </div>

    <!-- Mobile drawer -->
    <Transition name="slide-down">
      <div
        v-if="mobileOpen"
        class="lg:hidden glass border-t border-pink-100 px-6 pb-8 pt-4"
      >
        <ul class="flex flex-col gap-6">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="block font-sans text-base font-medium text-rose-900/80 hover:text-rose-600 transition-colors"
              @click="mobileOpen = false"
            >{{ link.label }}</a>
          </li>
        </ul>
        <a
          href="#contact"
          class="btn-primary mt-8 w-full justify-center"
          @click="mobileOpen = false"
        >Buyurtma berish</a>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled    = ref(false)
const mobileOpen  = ref(false)
const navRef      = ref(null)

const links = [
  { href: '#about',    label: 'Biz haqimizda' },
  { href: '#products', label: 'Mahsulotlar' },
  { href: '#gallery',  label: 'Galereya' },
  { href: '#why',      label: 'Nima uchun biz' },
  { href: '#contact',  label: 'Bog\'lanish' },
]

const onScroll = () => { scrolled.value = window.scrollY > 60 }

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav-top { background: transparent; }

.nav-scrolled {
  background: rgba(253,240,244,0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(249,168,212,0.2);
  box-shadow: 0 4px 30px rgba(244,114,182,0.08);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.35s cubic-bezier(.25,.46,.45,.94);
  overflow: hidden;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
}
.slide-down-enter-to,
.slide-down-leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>
