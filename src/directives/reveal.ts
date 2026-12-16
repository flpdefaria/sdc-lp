import type { Directive } from 'vue'

/**
 * Anima o elemento na primeira vez que ele entra na tela.
 * `v-reveal` sobe o elemento; `v-reveal:slap` o "cola" como um adesivo.
 * O valor é a posição na sequência: `v-reveal="2"` entra depois de `v-reveal="1"`.
 */
type Reveal = Directive<HTMLElement, number | undefined, string, 'slap'>

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

export const reveal: Reveal = {
  mounted(el, { arg, value = 0 }) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const classes = ['reveal', arg === 'slap' ? 'reveal--slap' : 'reveal--up']
    el.classList.add(...classes)
    el.style.setProperty('--reveal-delay', `${value * 90}ms`)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        el.classList.add('is-visible')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    observers.set(el, observer)

    // Sem as classes, o elemento volta a responder aos próprios efeitos de hover.
    el.addEventListener('animationend', function done(event) {
      if (event.target !== el) return
      el.classList.remove(...classes, 'is-visible')
      el.removeEventListener('animationend', done)
    })
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
  },
}

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: Reveal
  }
}
