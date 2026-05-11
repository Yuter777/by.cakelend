import { onMounted, onUnmounted } from 'vue'
import Lenis from '@studio-freight/lenis'

let lenisInstance = null

export function useLenis() {
  onMounted(() => {
    lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenisInstance.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  })

  onUnmounted(() => {
    lenisInstance?.destroy()
    lenisInstance = null
  })

  return { lenis: lenisInstance }
}
