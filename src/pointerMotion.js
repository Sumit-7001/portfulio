// Use element-relative coordinates so the effect also works on resized cards.
export const pointerMotion = {
  onPointerMove({ pointerType, currentTarget, clientX, clientY }) {
    if (pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    currentTarget.style.setProperty('--mx', (clientX - left) * 2 / width - 1)
    currentTarget.style.setProperty('--my', (clientY - top) * 2 / height - 1)
  },
  onPointerLeave({ currentTarget }) {
    currentTarget.style.removeProperty('--mx')
    currentTarget.style.removeProperty('--my')
  },
}
