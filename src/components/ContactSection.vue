<template>
  <section id="contact" class="relative py-28 lg:py-40 overflow-hidden">
    <!-- Premium dark gradient -->
    <div class="absolute inset-0"
         style="background: linear-gradient(135deg, #1a0a12 0%, #2d1020 40%, #1e0b1a 100%)" />
    <div class="absolute inset-0"
         style="background: radial-gradient(ellipse at 30% 50%, rgba(244,114,182,0.12) 0%, transparent 50%),
                            radial-gradient(ellipse at 75% 30%, rgba(201,149,106,0.1) 0%, transparent 45%)" />

    <!-- Floating elements -->
    <div class="absolute top-20 left-[10%] text-4xl opacity-20 animate-float">✦</div>
    <div class="absolute top-40 right-[8%] text-2xl opacity-15 animate-float-slow" style="animation-delay:1s">✦</div>
    <div class="absolute bottom-24 left-[20%] text-xl opacity-10 animate-float-fast" style="animation-delay:2s">✦</div>

    <div class="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
      <!-- Label -->
      <div class="inline-flex items-center gap-3 mb-8 reveal">
        <div class="h-px w-8 bg-rose-400/40" />
        <span class="font-sans text-xs tracking-widest uppercase text-rose-300/60 font-medium">Bog'lanish</span>
        <div class="h-px w-8 bg-rose-400/40" />
      </div>

      <!-- Headline -->
      <h2 class="font-display text-4xl lg:text-5xl xl:text-7xl text-white leading-tight mb-6 reveal" data-delay="100"
          style="font-weight:400; letter-spacing:-0.02em;">
        Orzuingizni<br />
        <em class="text-gradient not-italic">reallikka aylantiramiz</em>
      </h2>

      <p class="font-sans text-base lg:text-lg text-pink-200/50 leading-relaxed max-w-xl mx-auto mb-16 reveal" data-delay="200">
        Buyurtma berish yoki maslahat olish uchun bizga qulay kanal orqali murojaat qiling.
        Biz 24 soat ichida javob beramiz.
      </p>

      <!-- Contact buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-5 reveal" data-delay="300">
        <!-- Telegram -->
        <a
          href="https://t.me/bycakeaida"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn telegram group"
        >
          <div class="contact-btn-icon" style="background: linear-gradient(135deg, #27a7e7, #1b87c4);">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </div>
          <div class="contact-btn-text">
            <p class="text-white font-medium text-sm">Telegram</p>
            <p class="text-pink-300/60 text-xs">@bycakeaida</p>
          </div>
          <svg class="w-4 h-4 text-white/40 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>

        <!-- Instagram -->
        <a
          href="https://www.instagram.com/by.cakelend/"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn instagram group"
        >
          <div class="contact-btn-icon" style="background: linear-gradient(135deg, #f58529, #dd2a7b, #8134af);">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
          <div class="contact-btn-text">
            <p class="text-white font-medium text-sm">Instagram</p>
            <p class="text-pink-300/60 text-xs">@by.cakelend</p>
          </div>
          <svg class="w-4 h-4 text-white/40 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </div>

      <!-- Order form teaser -->
      <div class="mt-16 glass-dark rounded-3xl p-8 lg:p-12 border border-white/8 reveal" data-delay="400">
        <h3 class="font-display text-2xl lg:text-3xl text-white mb-3" style="font-weight:400;">
          Buyurtma formi
        </h3>
        <p class="font-sans text-sm text-pink-200/50 mb-8">
          Quyidagi ma'lumotlarni yuborib, tez javob oling
        </p>

        <div class="grid md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Ismingiz"
            class="w-full px-5 py-4 rounded-2xl font-sans text-sm text-white placeholder-pink-300/30 outline-none transition-all duration-300 focus:border-rose-400/50"
            style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);"
          />
          <input
            type="tel"
            placeholder="Telefon raqamingiz"
            class="w-full px-5 py-4 rounded-2xl font-sans text-sm text-white placeholder-pink-300/30 outline-none transition-all duration-300 focus:border-rose-400/50"
            style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);"
          />
        </div>

        <select
          class="w-full px-5 py-4 rounded-2xl font-sans text-sm text-pink-300/60 mb-4 outline-none transition-all duration-300"
          style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);"
        >
          <option value="" disabled selected>Mahsulot turini tanlang</option>
          <option>Custom Cake</option>
          <option>Bento Cake</option>
          <option>Cupcakes</option>
          <option>Sweet Gift Box</option>
          <option>Dessert Set</option>
        </select>

        <textarea
          rows="3"
          placeholder="Qo'shimcha istaklar yoki savol..."
          class="w-full px-5 py-4 rounded-2xl font-sans text-sm text-white placeholder-pink-300/30 outline-none resize-none transition-all duration-300 focus:border-rose-400/50 mb-6"
          style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);"
        />

        <button
          class="w-full btn-primary justify-center text-base py-5"
          @click.prevent="sendOrder"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
          </svg>
          Buyurtma yuborish
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
function sendOrder() {
  window.open('https://t.me/bycakeaida', '_blank')
}
</script>

<style scoped>
.contact-btn {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 24px;
  border-radius: 20px;
  width: 100%;
  max-width: 320px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
}
.contact-btn:hover {
  background: rgba(255,255,255,0.1);
  border-color: rgba(244,114,182,0.3);
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(244,114,182,0.2);
}
.contact-btn-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.contact-btn-text {
  text-align: left;
}
</style>
