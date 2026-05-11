<template>
  <section id="gallery" class="relative py-28 lg:py-40 overflow-hidden">
    <div class="blob w-[500px] h-[500px] bg-rose-100 bottom-0 left-[-100px]" />

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
        <div>
          <div class="inline-flex items-center gap-3 mb-6 reveal">
            <div class="h-px w-8 bg-rose-300" />
            <span class="font-sans text-xs tracking-widest uppercase text-rose-400 font-medium">Portfolio</span>
            <div class="h-px w-8 bg-rose-300" />
          </div>
          <h2 class="font-display text-4xl lg:text-5xl xl:text-6xl text-rose-950 leading-tight reveal" data-delay="100"
              style="font-weight:400;">
            Bizning<br />
            <em class="text-gradient not-italic">ijodiy asarlar</em>
          </h2>
        </div>
        <p class="font-sans text-base text-rose-900/55 max-w-xs lg:text-right reveal" data-delay="200">
          Har bir tort — alohida hikoya.<br />Quyida bizning ishlarimizdan namunalar.
        </p>
      </div>

      <!-- Masonry gallery -->
      <div class="masonry reveal" data-delay="150">
        <div
          v-for="(item, i) in gallery"
          :key="item.id"
          class="masonry-item gallery-card group cursor-pointer"
        >
          <div
            class="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500"
            :style="{ aspectRatio: item.ratio }"
          >
            <!-- Gradient placeholder representing a photo -->
            <div
              class="w-full h-full flex items-center justify-center"
              :style="{ background: item.bg }"
            >
              <div class="text-center">
                <span class="text-5xl lg:text-6xl block mb-2 transform group-hover:scale-110 transition-transform duration-500">
                  {{ item.emoji }}
                </span>
                <p class="font-display text-base text-rose-800/60 font-light italic">{{ item.label }}</p>
              </div>
            </div>

            <!-- Hover overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-5">
              <div class="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p class="font-display text-white text-lg" style="font-weight:400;">{{ item.title }}</p>
                <p class="font-sans text-pink-200 text-xs mt-1">{{ item.sub }}</p>
              </div>
            </div>

            <!-- Instagram icon -->
            <div class="absolute top-4 right-4 w-8 h-8 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
              <svg class="w-4 h-4 text-rose-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Instagram CTA -->
      <div class="text-center mt-16 reveal" data-delay="200">
        <p class="font-sans text-sm text-rose-900/50 mb-4">Barcha ishlarimizni ko'rish uchun</p>
        <a
          href="https://www.instagram.com/by.cakelend/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-sm transition-all duration-300 border border-rose-200 hover:border-rose-400 hover:bg-rose-50/40 text-rose-700 hover:-translate-y-1 hover:shadow-rose"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          @by.cakelend — Instagram
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const gallery = [
  { id:1,  emoji:'🎂', label:'Wedding Cake', title:'Wedding Masterpiece', sub:'Custom · 3 tier',     ratio:'3/4',  bg:'linear-gradient(135deg,#fce7f3,#fbcfe8)' },
  { id:2,  emoji:'🎀', label:'Bento Cake',   title:'Bento Dream',         sub:'Mini · Handmade',    ratio:'1/1',  bg:'linear-gradient(135deg,#fdf2f8,#fce7f3)' },
  { id:3,  emoji:'🧁', label:'Cupcake Set',  title:'Cupcake Collection',  sub:'12 pcs · Premium',   ratio:'4/3',  bg:'linear-gradient(135deg,#fff7ed,#fce7f3)' },
  { id:4,  emoji:'🌸', label:'Floral Cake',  title:'Floral Fantasy',      sub:'Sugar flowers',      ratio:'2/3',  bg:'linear-gradient(135deg,#fdf2f8,#f0fdf4)' },
  { id:5,  emoji:'🍫', label:'Choco Cake',   title:'Dark Chocolate',      sub:'Belgian · Ganache',  ratio:'1/1',  bg:'linear-gradient(135deg,#fef3c7,#fce7f3)' },
  { id:6,  emoji:'🎁', label:'Gift Box',     title:'Sweet Gift Box',      sub:'Assorted · Premium', ratio:'3/4',  bg:'linear-gradient(135deg,#fce7f3,#e0f2fe)' },
  { id:7,  emoji:'✨', label:'Mousse Cake',  title:'Velvet Mousse',       sub:'French style',       ratio:'4/3',  bg:'linear-gradient(135deg,#fff0f6,#fdf2f8)' },
  { id:8,  emoji:'🌹', label:'Rose Cake',    title:'Rose Garden',         sub:'Handcrafted roses',  ratio:'2/3',  bg:'linear-gradient(135deg,#fce7f3,#fff7ed)' },
  { id:9,  emoji:'🍰', label:'Birthday',     title:'Birthday Surprise',   sub:'Custom · Colorful',  ratio:'1/1',  bg:'linear-gradient(135deg,#fdf4ff,#fce7f3)' },
]
</script>
