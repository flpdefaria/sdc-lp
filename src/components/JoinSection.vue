<script setup lang="ts">
import { ref } from 'vue'
import { site } from '@/content/site'

const message = ref('')

function submit(event: Event) {
  // Com o serviço configurado, o navegador envia o formulário normalmente.
  if (site.join.action) return
  event.preventDefault()
  message.value = site.join.closedMessage
}
</script>

<template>
  <section id="join" class="join">
    <div class="join__stage">
      <div class="join__copy">
        <p v-reveal class="kicker join__kicker">{{ site.join.kicker }}</p>
        <h2 v-reveal="1" class="title">{{ site.join.title }}</h2>
        <p v-reveal="2" class="lead join__text">{{ site.join.text }}</p>
        <form
          class="join__form"
          method="post"
          :action="site.join.action || undefined"
          @submit="submit"
        >
          <input
            type="email"
            name="email"
            aria-label="Email"
            autocomplete="email"
            required
            :placeholder="site.join.placeholder"
          />
          <button class="button button--ghost" type="submit">{{ site.join.button }}</button>
        </form>
        <p class="join__message" role="status">{{ message }}</p>
      </div>
      <img v-reveal:slap="2" class="join__art" :src="site.join.image" alt="" loading="lazy" />
    </div>
  </section>
</template>

<style scoped>
.join {
  --focus-color: var(--sdc-text-ink);

  overflow: hidden;
  background: var(--sdc-brand-caramelo);
  color: var(--sdc-text-ink);
}

.join__stage {
  position: relative;
  max-width: 1440px;
  margin-inline: auto;
  padding: 72px var(--gutter) 48px;
}

.join__kicker,
.join__text {
  color: inherit;
}

.join__text {
  margin-top: 29px;
}

.join__form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 30px;
}

.join__form input {
  flex: 1 1 240px;
  min-width: 0;
  max-width: 420px;
  height: 56px;
  padding-inline: 17px;
  border: 3px solid var(--sdc-border-ink);
  border-radius: 8px;
  background: var(--sdc-sticker-diecut);
  color: var(--sdc-text-ink);
  font: inherit;
}

.join__form input::placeholder {
  color: var(--sdc-text-muted);
  opacity: 1;
}

.join__message {
  min-height: 24px;
  margin-top: 16px;
  font-weight: 700;
}

.join__art {
  width: min(80%, 340px);
  margin: 24px auto 0;
  rotate: -6deg;
}

@media (min-width: 900px) {
  .join__stage {
    min-height: 520px;
    padding-block: 120px 60px;
  }

  .join__copy {
    max-width: min(620px, 56vw);
  }

  .join__art {
    position: absolute;
    top: 38px;
    right: 2.78%;
    width: min(27.78vw, 400px);
    margin: 0;
  }
}
</style>
