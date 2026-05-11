import { onMounted, onUnmounted } from 'vue'

export function useCursor() {
  let cursorEl = null

  const onMove = (e) => {
    if (!cursorEl) return
    cursorEl.style.left = e.clientX + 'px'
    cursorEl.style.top  = e.clientY + 'px'
  }

  onMounted(() => {
    cursorEl = document.getElementById('cursor-glow')
    window.addEventListener('mousemove', onMove, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', onMove)
  })
}
