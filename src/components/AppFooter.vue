<template>
  <footer class="relative py-16 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-rose-950 to-[#120609]" />
    <div class="absolute inset-0"
         style="background: radial-gradient(ellipse at 50% 0%, rgba(244,114,182,0.08) 0%, transparent 60%)" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div class="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">

        <!-- Brand -->
        <div class="text-center lg:text-left max-w-xs">
          <div class="flex items-center gap-3 justify-center lg:justify-start mb-4">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center shadow-rose">
              <span class="text-white text-sm font-display font-medium">B</span>
            </div>
            <span class="font-display text-xl tracking-wider text-white">BY_CAKELEND</span>
          </div>
          <p class="font-sans text-sm text-pink-200/40 leading-relaxed">
            Har bir bayramingizni unutilmas qiluvchi premium handmade shirinliklar studiyasi.
          </p>
        </div>

        <!-- Links -->
        <div class="grid grid-cols-2 gap-x-16 gap-y-3 text-center lg:text-left">
          <div>
            <p class="font-sans text-[10px] tracking-widest uppercase text-rose-300/40 mb-4 font-medium">Sahifalar</p>
            <ul class="space-y-2">
              <li v-for="l in navLinks" :key="l.href">
                <a :href="l.href" class="font-sans text-sm text-pink-200/50 hover:text-pink-200 transition-colors">{{ l.label }}</a>
              </li>
            </ul>
          </div>
          <div>
            <p class="font-sans text-[10px] tracking-widest uppercase text-rose-300/40 mb-4 font-medium">Mahsulotlar</p>
            <ul class="space-y-2">
              <li v-for="p in products" :key="p">
                <a href="#products" class="font-sans text-sm text-pink-200/50 hover:text-pink-200 transition-colors">{{ p }}</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Social + CTA -->
        <div class="text-center lg:text-right">
          <p class="font-sans text-[10px] tracking-widest uppercase text-rose-300/40 mb-4 font-medium">Ijtimoiy tarmoqlar</p>
          <div class="flex items-center justify-center lg:justify-end gap-3 mb-6">
            <a
              href="https://www.instagram.com/by.cakelend/"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
              style="background: linear-gradient(135deg, #f58529, #dd2a7b, #8134af)"
            >
              <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <a
              href="https://t.me/bycakeaida"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
              style="background: linear-gradient(135deg, #27a7e7, #1b87c4)"
            >
              <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>

          <a href="#contact" class="btn-primary text-sm">
            Buyurtma berish ✦
          </a>
        </div>
      </div>

      <!-- Divider -->
      <div class="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="font-sans text-xs text-pink-200/25">
          © {{ new Date().getFullYear() }} BY_CAKELEND. Barcha huquqlar himoyalangan.
        </p>
        <p class="font-sans text-xs text-pink-200/20 flex items-center gap-1">
          Made with
          <span class="text-rose-400">♥</span>
          in Uzbekistan
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const navLinks = [
  { href: '#about',   label: 'Biz haqimizda' },
  { href: '#gallery', label: 'Galereya' },
  { href: '#why',     label: 'Nima uchun biz' },
  { href: '#contact', label: "Bog'lanish" },
]

const products = ['Custom Cakes', 'Bento Cakes', 'Cupcakes', 'Sweet Gifts']
</script>
