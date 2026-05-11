<template>
  <div id="app-root" class="relative overflow-x-hidden">
    <!-- Cursor glow -->
    <div id="cursor-glow" class="hidden lg:block" />

    <!-- Navigation -->
    <AppNav />

    <!-- Main content -->
    <main>
      <HeroSection />
      <AboutSection />
      <ProductShowcase />
      <GallerySection />
      <WhySection />
      <TestimonialsSection />
      <ContactSection />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppNav            from '@/components/AppNav.vue'
import HeroSection       from '@/components/HeroSection.vue'
import AboutSection      from '@/components/AboutSection.vue'
import ProductShowcase   from '@/components/ProductShowcase.vue'
import GallerySection    from '@/components/GallerySection.vue'
import WhySection        from '@/components/WhySection.vue'
import TestimonialsSection from '@/components/TestimonialsSection.vue'
import ContactSection    from '@/components/ContactSection.vue'
import AppFooter         from '@/components/AppFooter.vue'

import { useLenis }       from '@/composables/useLenis.js'
import { useScrollReveal } from '@/composables/useScrollReveal.js'
import { useCursor }      from '@/composables/useCursor.js'

useLenis()
useScrollReveal()
useCursor()
</script>
