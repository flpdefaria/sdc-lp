<script setup lang="ts">
import { site } from '@/content/site'
import logo from '@/assets/images/logo-stacked.svg'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div>
          <img class="footer__logo" :src="logo" :alt="site.name" width="164" height="152" />
          <p class="footer__tagline">{{ site.footer.tagline }}</p>
        </div>
        <nav class="footer__nav" aria-label="Footer">
          <div v-for="column in site.footer.columns" :key="column.title">
            <h2 class="kicker footer__heading">{{ column.title }}</h2>
            <ul>
              <li v-for="link in column.links" :key="link.label">
                <a :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <p class="footer__legal">© {{ year }} {{ site.footer.legal }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: 79px 26px;
}

.footer__top {
  display: grid;
  gap: 40px;
  padding-bottom: 25px;
  border-bottom: 1px solid var(--sdc-border-subtle);
}

.footer__logo {
  margin-left: -2px;
}

.footer__tagline {
  margin-top: 19px;
  color: var(--sdc-accent-yellow);
  font-family: var(--font-tag);
  font-size: clamp(18px, 1.53vw, 22px);
  line-height: 1.15;
}

.footer__nav {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 20px;
}

.footer__heading {
  margin-bottom: 15px;
  color: var(--sdc-brand-caramelo);
}

.footer__nav a {
  display: inline-block;
  padding-block: 4px;
  color: var(--sdc-text-secondary);
  text-decoration: none;
}

.footer__nav a[href]:hover {
  color: var(--sdc-accent-yellow);
}

.footer__legal {
  margin-top: 19px;
  color: var(--sdc-text-muted);
  font-family: var(--font-label);
  font-size: 11px;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (min-width: 640px) {
  .footer__nav {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 1100px) {
  .footer__top {
    grid-template-columns: 524fr 724fr;
    gap: 0;
  }

  .footer__nav {
    grid-template-columns: repeat(3, 190fr) 154fr;
    gap: 0;
    padding-top: 9px;
  }
}
</style>
