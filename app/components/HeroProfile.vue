<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { ref } from 'vue';
import type { ProfileData, SectionId } from '~/types/cv';

defineProps<{
  profile: ProfileData;
  tickerItems: string[];
}>();

const emit = defineEmits<{
  (e: 'navigate', id: SectionId): void;
}>();

const tiltX = ref(2.5);
const tiltY = ref(-3.5);
const isHoveringCard = ref(false);

function onNavigate(id: SectionId) {
  emit('navigate', id);
}

function onCardMove(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement | null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const normX = (event.clientX - rect.left) / rect.width - 0.5;
  const normY = (event.clientY - rect.top) / rect.height - 0.5;
  tiltY.value = normX * 14;
  tiltX.value = -normY * 12;
  isHoveringCard.value = true;
}

function onCardLeave() {
  tiltX.value = 2.5;
  tiltY.value = -3.5;
  isHoveringCard.value = false;
}
</script>

<template>
  <section
    id="profile"
    aria-labelledby="profile-heading"
    class="bg-ground pt-24 sm:pt-32"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-7">
          <p class="hero-enter-title select-none font-display text-[clamp(1.375rem,3.1vw,2.75rem)] font-extrabold uppercase leading-none tracking-[-0.02em] text-white/25">
            Hi, I'm Bayu, a
          </p>

          <h1
            id="profile-heading"
            class="hero-enter-title mt-3.5 font-display text-[clamp(2.9rem,7.2vw,5.75rem)] font-extrabold uppercase leading-[0.89] tracking-[-0.045em] text-ink"
          >
            <span class="block">Network &amp;</span>
            <span class="block">Cybersecurity</span>
            <span class="block text-accent">Engineer.</span>
            <span class="sr-only"> — {{ profile.fullName }}</span>
          </h1>

          <p class="hero-enter-step-1 mt-6 max-w-xl text-base leading-[1.6] text-muted sm:text-lg">
            {{ profile.tagline }}
          </p>

          <div class="hero-enter-step-2 mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="#contact"
              class="btn-pill btn-pill--accent w-full sm:w-auto"
              @click.prevent="onNavigate('contact')"
            >
              <span>Get in Touch</span>
              <Icon icon="ph:arrow-right" width="16" height="16" aria-hidden="true" />
            </a>

            <a
              href="#projects"
              class="hairline-link justify-center font-mono text-xs uppercase tracking-[0.08em] text-ink sm:justify-start"
              @click.prevent="onNavigate('projects')"
            >
              <span>View Projects</span>
              <Icon icon="ph:arrow-up-right" width="14" height="14" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="hero-enter-step-2 lg:col-span-5">
          <div
            class="hero-card-stage mx-auto w-full max-w-[300px] lg:mx-auto lg:max-w-[290px] xl:max-w-[300px]"
            @mousemove="onCardMove"
            @mouseleave="onCardLeave"
          >
            <figure
              class="hero-floating-card border border-hairline bg-surface"
              :style="{
                transform: `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(${isHoveringCard ? '-6px' : '0px'})`,
              }"
            >
              <div class="aspect-[4/5] w-full overflow-hidden">
                <img
                  :src="profile.photoUrl"
                  :alt="`Portrait of ${profile.fullName}`"
                  width="1374"
                  height="1815"
                  decoding="async"
                  class="h-full w-full object-cover object-top"
                >
              </div>

              <figcaption
                class="flex items-center justify-center border-t border-hairline px-4 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
              >
                <span>{{ profile.fullName }}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <dl class="hero-enter-step-3 mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-hairline pt-8 pb-10 sm:mt-16 sm:pb-12 lg:grid-cols-4">
        <div v-for="fact in profile.facts" :key="fact.label">
          <dd class="whitespace-nowrap font-display text-2xl font-bold tracking-[-0.03em] text-ink tabular-nums sm:text-3xl lg:text-[2.75rem]">
            {{ fact.value }}
          </dd>
          <dt class="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:text-xs">
            {{ fact.label }}
          </dt>
        </div>
      </dl>
    </div>

    <div class="ticker-wrap overflow-hidden border-y border-hairline bg-ground py-3.5">
      <div class="ticker-track items-center gap-6 px-4">
        <template v-for="(item, idx) in tickerItems" :key="`primary-${idx}`">
          <span class="whitespace-nowrap font-display text-sm font-medium tracking-[-0.01em] text-muted sm:text-base">
            {{ item }}
          </span>
          <span class="text-xs text-accent" aria-hidden="true">✦</span>
        </template>

        <template v-for="(item, idx) in tickerItems" :key="`dup-${idx}`">
          <span
            aria-hidden="true"
            class="whitespace-nowrap font-display text-sm font-medium tracking-[-0.01em] text-muted sm:text-base"
          >
            {{ item }}
          </span>
          <span class="text-xs text-accent" aria-hidden="true">✦</span>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-card-stage {
  perspective: 1100px;
}

.hero-floating-card {
  transform-style: preserve-3d;
  box-shadow: 0 22px 44px -18px rgba(0, 0, 0, 0.72);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease;
}

.hero-card-stage:hover .hero-floating-card {
  box-shadow: 0 28px 54px -16px rgba(0, 0, 0, 0.85);
}

@media (prefers-reduced-motion: reduce) {
  .hero-floating-card {
    transform: none !important;
    transition: none;
  }
}
</style>
