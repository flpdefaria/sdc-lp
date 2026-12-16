<script setup lang="ts">
import { introMounted } from '@/composables/intro'
import IntroSplash from '@/components/IntroSplash.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import MarqueeBand from '@/components/MarqueeBand.vue'
import StorySection from '@/components/StorySection.vue'
import CrewSection from '@/components/CrewSection.vue'
import ShopSection from '@/components/ShopSection.vue'
import PackSection from '@/components/PackSection.vue'
import WallSection from '@/components/WallSection.vue'
import SlogansSection from '@/components/SlogansSection.vue'
import JoinSection from '@/components/JoinSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <IntroSplash v-if="introMounted" />
  <SiteHeader />
  <main>
    <HeroSection />
    <MarqueeBand />
    <StorySection />
    <CrewSection />
    <ShopSection />
    <PackSection />
    <WallSection />
    <SlogansSection />
    <JoinSection />
  </main>
  <SiteFooter />
</template>
