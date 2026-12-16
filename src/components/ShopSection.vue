<script setup lang="ts">
import { site } from '@/content/site'
import CharacterSticker from '@/components/CharacterSticker.vue'
</script>

<template>
  <section id="shop" class="shop">
    <div class="container">
      <div class="shop__head">
        <div>
          <p class="kicker">{{ site.shop.kicker }}</p>
          <h2 class="title">{{ site.shop.title }}</h2>
        </div>
        <a class="button button--ghost" :href="site.shop.cta.href">{{ site.shop.cta.label }}</a>
      </div>
      <ul class="shop__list">
        <li v-for="product in site.shop.products" :key="product.name" class="product">
          <div class="product__stage">
            <CharacterSticker
              class="product__sticker"
              :image="product.image"
              :label="product.sticker"
              alt=""
            />
          </div>
          <div class="product__body">
            <p class="product__detail">{{ product.detail }}</p>
            <h3 class="product__name">{{ product.name }}</h3>
            <div class="product__footer">
              <p class="product__price">{{ product.price }}</p>
              <a
                class="button"
                :href="product.href"
                :aria-label="`${site.shop.productCta}: ${product.name}`"
              >
                {{ site.shop.productCta }}
              </a>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.shop {
  padding-block: var(--section-space);
  background: var(--sdc-bg-raised);
}

.shop__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.shop__list {
  display: grid;
  gap: 24px;
  margin-top: clamp(40px, 6.04vw, 87px);
}

.product {
  --sticker-scale: 0.7056;

  overflow: hidden;
  border-radius: 24px;
  background: var(--sdc-bg-surface);
}

.product__stage {
  display: grid;
  place-items: center;
  height: 276px;
  overflow: hidden;
  background: var(--sdc-brand-brick);
}

.product__sticker {
  rotate: 5deg;
}

.product__body {
  padding: 16px;
}

.product__detail {
  color: var(--sdc-text-secondary);
  font-family: var(--font-label);
  font-size: 11px;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.product__name {
  margin-top: 8px;
  font-family: var(--font-headline);
  font-size: 21.5px;
  line-height: 1.15;
  letter-spacing: 0.015em;
  text-transform: uppercase;
}

.product__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
}

.product__price {
  color: var(--sdc-brand-caramelo);
  font-family: var(--font-headline);
  font-size: 31.4px;
  line-height: 1.1;
  letter-spacing: 0.01em;
}

@media (min-width: 640px) {
  .shop__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1200px) {
  .shop__head .button {
    margin-bottom: -22px;
  }

  .shop__list {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
