<template>
  <section id="hero" class="relative min-h-screen flex items-center overflow-hidden noise">
    <!-- Ambient gradient blobs -->
    <div class="blob w-[600px] h-[600px] bg-pink-200 top-[-100px] right-[-100px]" />
    <div class="blob w-[500px] h-[500px] bg-rose-100 bottom-[0] left-[-150px]" />
    <div class="blob w-[300px] h-[300px] bg-amber-100 top-[30%] left-[35%]" style="opacity:.2" />

    <!-- Three.js canvas -->
    <canvas ref="canvasRef" class="absolute inset-0 w-full h-full pointer-events-none" style="z-index:0" />

    <!-- Floating particles -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden" style="z-index:1">
      <div
        v-for="p in particles"
        :key="p.id"
        class="absolute rounded-full"
        :style="p.style"
      />
    </div>

    <!-- Content -->
    <div class="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 w-full" style="z-index:2">
      <div class="grid lg:grid-cols-2 gap-16 items-center">

        <!-- Text block -->
        <div>
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 border border-pink-200/60 hero-item" data-delay="0">
            <span class="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse-soft" />
            <span class="font-sans text-xs tracking-widest uppercase text-rose-600 font-medium">Handmade with love</span>
          </div>

          <!-- Headline -->
          <h1 class="font-display leading-tight mb-6 hero-item" data-delay="120"
              style="font-size: clamp(3rem, 7vw, 6rem); font-weight: 400; color: #2d1b2e;">
            Har bir tort —<br />
            <em class="text-gradient not-italic">san'at asari</em>
          </h1>

          <!-- Sub headline -->
          <p class="font-sans text-lg lg:text-xl text-rose-900/60 leading-relaxed mb-10 max-w-lg hero-item" data-delay="240">
            Buyurtmali tortlar, bento keklar va premium shirinliklar —
            har biri ruh va mahorat bilan yaratilgan. Siz uchun
            unutilmas bayram tayyorlaymiz.
          </p>

          <!-- CTA buttons -->
          <div class="flex flex-wrap gap-4 hero-item" data-delay="360">
            <a href="#contact" class="btn-primary text-sm lg:text-base">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Buyurtma berish
            </a>
            <a href="#gallery" class="btn-outline text-sm lg:text-base">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Portfolio ko'rish
            </a>
          </div>

          <!-- Social proof strip -->
          <div class="flex items-center gap-6 mt-12 hero-item" data-delay="480">
            <div class="flex -space-x-3">
              <div v-for="i in 4" :key="i"
                class="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-gradient-to-br from-pink-200 to-rose-300 shadow-sm"
              />
            </div>
            <div>
              <div class="flex items-center gap-1 mb-0.5">
                <svg v-for="i in 5" :key="i" class="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <p class="font-sans text-xs text-rose-900/60">500+ mamnun mijoz</p>
            </div>
          </div>
        </div>

        <!-- Visual card stack -->
        <div class="relative flex items-center justify-center h-[500px] lg:h-[620px]">

          <!-- Main showcase card -->
          <div class="hero-cake-card glass rounded-3xl overflow-hidden shadow-premium w-72 lg:w-80 absolute"
               style="top:50%; left:50%; transform:translate(-50%,-55%) rotate(-2deg);">
            <div class="aspect-[4/5] bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50 flex items-center justify-center">
              <CakeIllustration :size="220" />
            </div>
            <div class="p-5 border-t border-pink-100/60">
              <p class="font-display text-lg text-rose-900">Custom Luxury Cake</p>
              <p class="font-sans text-xs text-rose-500/70 mt-1">Handcrafted · Premium · Unique</p>
            </div>
          </div>

          <!-- Floating accent cards -->
          <div class="glass rounded-2xl p-4 shadow-glass absolute animate-float"
               style="top:5%; right:5%; animation-delay:0.5s;">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-200 to-rose-300 flex items-center justify-center mb-2">
              <span class="text-2xl">🎂</span>
            </div>
            <p class="font-sans text-[11px] font-medium text-rose-800">Bento Cake</p>
          </div>

          <div class="glass rounded-2xl p-4 shadow-glass absolute animate-float-slow"
               style="bottom:10%; right:0%; animation-delay:1.2s;">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-200 to-pink-300 flex items-center justify-center mb-2">
              <span class="text-2xl">🧁</span>
            </div>
            <p class="font-sans text-[11px] font-medium text-rose-800">Cupcakes</p>
          </div>

          <div class="glass rounded-2xl p-4 shadow-glass absolute animate-float"
               style="bottom:15%; left:0%; animation-delay:0.8s;">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-rose-200 flex items-center justify-center mb-2">
              <span class="text-2xl">🍫</span>
            </div>
            <p class="font-sans text-[11px] font-medium text-rose-800">Sweet Gifts</p>
          </div>

          <!-- Sparkle label -->
          <div class="absolute top-[8%] left-[5%] glass rounded-full px-4 py-2 animate-float-fast shadow-glass"
               style="animation-delay:0.3s;">
            <span class="font-sans text-xs font-medium text-rose-700">✨ Handmade</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce" style="z-index:2">
      <span class="font-sans text-xs tracking-widest uppercase text-rose-400/60">Scroll</span>
      <div class="w-px h-12 bg-gradient-to-b from-rose-300/60 to-transparent" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import CakeIllustration from '@/components/CakeIllustration.vue'

const canvasRef = ref(null)

// Floating particles
const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  style: {
    width:  `${4 + Math.random() * 8}px`,
    height: `${4 + Math.random() * 8}px`,
    left:   `${Math.random() * 100}%`,
    top:    `${Math.random() * 100}%`,
    background: i % 3 === 0
      ? 'rgba(244,114,182,0.25)'
      : i % 3 === 1
        ? 'rgba(253,186,116,0.2)'
        : 'rgba(249,168,212,0.3)',
    animation: `float ${5 + Math.random() * 8}s ease-in-out infinite`,
    animationDelay: `${Math.random() * 6}s`,
  },
}))

// GSAP hero entrance
onMounted(() => {
  const items = document.querySelectorAll('.hero-item')
  gsap.set(items, { opacity: 0, y: 30 })
  items.forEach((el, i) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1,
      delay: 0.3 + i * 0.14,
      ease: 'power3.out',
    })
  })

  // Cake card entrance
  gsap.from('.hero-cake-card', {
    opacity: 0, scale: 0.85, y: 40,
    duration: 1.2, delay: 0.6,
    ease: 'power3.out',
  })

  // Three.js subtle background
  initThree()

  // Mouse parallax
  window.addEventListener('mousemove', onParallax, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onParallax)
  cleanupThree()
})

function onParallax(e) {
  const cx = window.innerWidth  / 2
  const cy = window.innerHeight / 2
  const dx = (e.clientX - cx) / cx
  const dy = (e.clientY - cy) / cy

  gsap.to('.hero-cake-card', {
    rotateY: dx * 6, rotateX: -dy * 4,
    duration: 0.8, ease: 'power2.out',
  })
}

// ─── Minimal Three.js scene (floating orbs) ───
let renderer, scene, camera, animId

function initThree() {
  const canvas = canvasRef.value
  if (!canvas) return

  import('three').then(({ WebGLRenderer, Scene, PerspectiveCamera, Mesh, SphereGeometry, MeshBasicMaterial, AdditiveBlending, Color }) => {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)

    scene  = new Scene()
    camera = new PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100)
    camera.position.z = 5

    const colors = [0xf9a8d4, 0xfbcfe8, 0xfecdd3, 0xfde68a, 0xfca5a1]
    const orbs   = []

    for (let i = 0; i < 12; i++) {
      const geo  = new SphereGeometry(0.18 + Math.random() * 0.22, 16, 16)
      const mat  = new MeshBasicMaterial({
        color: new Color(colors[i % colors.length]),
        transparent: true,
        opacity: 0.35,
        blending: AdditiveBlending,
        depthWrite: false,
      })
      const mesh = new Mesh(geo, mat)
      mesh.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 2,
      )
      mesh.userData = { speed: 0.3 + Math.random() * 0.6, offset: Math.random() * Math.PI * 2 }
      scene.add(mesh)
      orbs.push(mesh)
    }

    const resize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', resize, { passive: true })

    let t = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += 0.008
      orbs.forEach((orb) => {
        orb.position.y += Math.sin(t * orb.userData.speed + orb.userData.offset) * 0.003
        orb.position.x += Math.cos(t * orb.userData.speed * 0.7 + orb.userData.offset) * 0.002
      })
      renderer.render(scene, camera)
    }
    animate()
  })
}

function cleanupThree() {
  if (animId) cancelAnimationFrame(animId)
  renderer?.dispose()
}
</script>

<style scoped>
.hero-item { opacity: 0; }
</style>
