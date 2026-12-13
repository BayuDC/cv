<script setup lang="ts">
import type { AboutData } from '~/types/cv';

const props = defineProps<{
  about: AboutData;
}>();

interface WordToken {
  text: string;
  trailingSpace: boolean;
  isAccent: boolean;
}

const leadContainerRef = ref<HTMLElement | null>(null);
const litWordCount = ref(0);
const isReducedMotion = ref(false);

const tokens = computed<WordToken[]>(() => {
  const words = props.about.leadParagraph.split(/\s+/).filter(Boolean);
  const normalizedPhrases = props.about.leadHighlights.map((phrase) => phrase.toLowerCase().split(/\s+/));

  const accentIndices = new Set<number>();
  for (const phraseWords of normalizedPhrases) {
    for (let i = 0; i <= words.length - phraseWords.length; i += 1) {
      let matched = true;
      for (let j = 0; j < phraseWords.length; j += 1) {
        const cleanWord = words[i + j]?.toLowerCase().replace(/[.,;:!?]/g, '') ?? '';
        if (cleanWord !== phraseWords[j]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        for (let j = 0; j < phraseWords.length; j += 1) {
          accentIndices.add(i + j);
        }
      }
    }
  }

  return words.map((word, index) => ({
    text: word,
    trailingSpace: index < words.length - 1,
    isAccent: accentIndices.has(index),
  }));
});

function updateHighlightProgress() {
  if (!import.meta.client) {
    return;
  }

  const total = tokens.value.length;
  if (isReducedMotion.value || !leadContainerRef.value) {
    litWordCount.value = total;
    return;
  }

  const rect = leadContainerRef.value.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const start = vh * 0.86;
  const end = vh * 0.36;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

  if (atBottom) {
    litWordCount.value = total;
    return;
  }

  const progress = (start - rect.top) / Math.max(1, start - end + rect.height * 0.6);
  const clamped = Math.max(0, Math.min(1, progress));
  litWordCount.value = Math.max(4, Math.round(clamped * total));
}

let rafId = 0;

function onScrollUpdate() {
  if (rafId) {
    return;
  }

  rafId = window.requestAnimationFrame(() => {
    updateHighlightProgress();
    rafId = 0;
  });
}

onMounted(() => {
  isReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  updateHighlightProgress();
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  window.addEventListener('resize', onScrollUpdate, { passive: true });
});

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('scroll', onScrollUpdate);
    window.removeEventListener('resize', onScrollUpdate);
    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
  }
});
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-heading"
    class="border-b border-hairline bg-ground py-16 sm:py-24"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-5">
          <p class="mono-label text-accent">
            About
          </p>
          <h2
            id="about-heading"
            class="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Engineering discipline meets security defense.
          </h2>
          <p class="mt-4 max-w-sm text-base leading-relaxed text-muted">
            Telecommunication background, Linux operations, and practical cybersecurity readiness.
          </p>
        </div>

        <div class="lg:col-span-6 lg:col-start-7">
          <p
            ref="leadContainerRef"
            class="font-display text-2xl font-semibold leading-[1.28] tracking-[-0.02em] text-ink sm:text-[1.875rem]"
          >
            <template v-for="(token, idx) in tokens" :key="`${idx}-${token.text}`">
              <span
                :class="[
                  'word-hl-token',
                  token.isAccent ? 'is-accent' : '',
                  idx < litWordCount ? 'is-lit' : '',
                ]"
              >{{ token.text }}</span>{{ token.trailingSpace ? ' ' : '' }}
            </template>
          </p>

          <p class="mt-7 text-base leading-[1.7] text-muted sm:text-[1.0625rem]">
            {{ about.secondaryParagraph }}
          </p>

          <p class="mt-7 border-t border-hairline pt-5 text-base font-medium text-ink">
            {{ about.directionNote }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
