<script setup lang="ts">
import { ref } from 'vue'
import { site } from '@/content/site'
import logo from '@/assets/images/logo-mono.svg'

const open = ref(false)
const toggle = ref<HTMLButtonElement>()

function closeWithEscape() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}
</script>

<template>
  <header class="header" @keydown.esc="closeWithEscape">
    <div class="header__inner">
      <a href="#top" @click="open = false">
        <img :src="logo" :alt="site.name" width="70" height="56" />
      </a>

      <nav id="site-nav" class="header__nav" :class="{ 'is-open': open }" aria-label="Main">
        <ul>
          <li v-for="item in site.nav" :key="item.label">
            <a :href="item.href" @click="open = false">{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <a class="button header__cta" :href="site.navCta.href" @click="open = false">
        {{ site.navCta.label }}
      </a>

      <button
        ref="toggle"
        class="header__toggle"
        type="button"
        aria-controls="site-nav"
        :aria-expanded="open"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <span /><span /><span />
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--header-height);
  border-bottom: 1px solid var(--sdc-border-subtle);
  background: var(--sdc-bg-canvas);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: 1440px;
  height: 100%;
  margin-inline: auto;
  padding-inline: clamp(20px, 4.445vw, 64px);
}

.header__nav ul {
  display: flex;
  gap: clamp(20px, 3vw, 43px);
}

.header__nav a {
  display: block;
  padding-block: 10px;
  color: var(--sdc-text-secondary);
  font-family: var(--font-label);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
}

.header__nav a:hover {
  color: var(--sdc-accent-yellow);
}

/* Traço que se "pinta" sob o link */
.header__nav a::after {
  content: '';
  display: block;
  height: 3px;
  margin-bottom: -5px;
  translate: 0 2px;
  background: var(--sdc-accent-yellow);
  scale: 0 1;
  transform-origin: left;
  transition: scale 0.2s;
}

.header__nav a:hover::after {
  scale: 1 1;
}

@media (prefers-reduced-motion: reduce) {
  .header__nav a::after {
    transition: none;
  }
}

.header__toggle {
  display: none;
}

@media (min-width: 1280px) {
  .header__nav {
    padding-left: 140px;
  }
}

@media (max-width: 899px) {
  .header__cta {
    margin-left: auto;
    padding: 12px 16px;
    font-size: 13px;
  }

  .header__toggle {
    display: grid;
    align-content: center;
    gap: 6px;
    width: 44px;
    height: 44px;
    padding: 8px;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .header__toggle span {
    height: 3px;
    border-radius: 2px;
    background: var(--sdc-text-primary);
  }

  .header__nav {
    display: none;
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    max-height: calc(100dvh - var(--header-height));
    padding: 12px 20px 24px;
    overflow-y: auto;
    border-bottom: 1px solid var(--sdc-border-subtle);
    background: var(--sdc-bg-canvas);
  }

  .header__nav.is-open {
    display: block;
  }

  .header__nav ul {
    display: block;
  }

  .header__nav a {
    padding-block: 14px;
    font-size: 16px;
  }
}
</style>
