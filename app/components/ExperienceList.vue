<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { ExperienceItem, SectionId } from '~/types/cv';

defineProps<{
  items: ExperienceItem[];
}>();

const emit = defineEmits<{
  (e: 'navigate', id: SectionId): void;
}>();

function onNavigate(id: SectionId) {
  emit('navigate', id);
}
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-heading"
    class="border-b border-hairline bg-ground py-16 sm:py-24"
  >
    <div class="editorial-wrap">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-xl">
          <p class="mono-label text-accent">
            Experience
          </p>
          <h2
            id="experience-heading"
            class="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Field &amp; operational roles.
          </h2>

        </div>

        <a
          href="#projects"
          class="hairline-link shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-ink"
          @click.prevent="onNavigate('projects')"
        >
          <span>View Projects</span>
          <Icon icon="ph:arrow-right" width="14" height="14" aria-hidden="true" />
        </a>
      </div>

      <div class="mt-12 divide-y divide-hairline border-y border-hairline">
        <article
          v-for="(item, idx) in items"
          :key="item.id"
          class="grid grid-cols-1 items-start gap-6 py-8 lg:grid-cols-12 lg:gap-8"
        >
          <div class="lg:col-span-1">
            <span class="font-mono text-sm font-medium text-subtle tabular-nums">
              {{ String(idx + 1).padStart(2, '0') }}
            </span>
          </div>

          <div class="lg:col-span-4">
            <p class="mono-label text-accent">
              {{ item.tag }}
            </p>
            <p class="mt-2 font-display text-lg font-semibold text-ink">
              {{ item.organization }}
            </p>
            <p class="mt-1 font-mono text-xs uppercase tracking-[0.06em] text-muted tabular-nums">
              {{ item.period }}
            </p>
          </div>

          <div class="lg:col-span-7">
            <h3 class="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              {{ item.role }}
            </h3>
            <p class="mt-2.5 text-base leading-relaxed text-muted">
              {{ item.summary }}
            </p>

            <ul class="mt-5 divide-y divide-hairline border-t border-hairline">
              <li
                v-for="highlight in item.highlights"
                :key="highlight"
                class="py-3 text-sm leading-relaxed text-ink sm:text-base"
              >
                {{ highlight }}
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
