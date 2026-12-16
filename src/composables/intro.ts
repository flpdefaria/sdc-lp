import { ref, watch } from 'vue'

const STORAGE_KEY = 'sdc-intro-seen'

/** Uma vez por visita; nunca em links diretos para uma seção ou com "reduzir movimento". */
function shouldPlay() {
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return false
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Navegador sem armazenamento: a abertura apenas toca de novo a cada visita.
  }
  return true
}

/** A abertura está no DOM. */
export const introMounted = ref(shouldPlay())

/** A abertura ainda cobre a página: as animações do site esperam por ela. */
export const introCovering = ref(introMounted.value)

/** Executa `callback` quando a página estiver visível; devolve como cancelar. */
export function whenPageVisible(callback: () => void) {
  if (!introCovering.value) {
    callback()
    return () => {}
  }
  return watch(introCovering, callback, { once: true })
}
