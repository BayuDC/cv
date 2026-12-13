<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { EducationItem } from '~/types/cv';

defineProps<{
  items: EducationItem[];
}>();
</script>

<template>
  <section
    id="education"
    aria-labelledby="education-heading"
    class="border-b border-hairline bg-ground py-16 sm:py-24"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-5">
          <p class="mono-label text-accent">
            Education
          </p>
          <h2
            id="education-heading"
            class="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Academic foundation.
          </h2>
          <p class="mt-4 max-w-sm text-base leading-relaxed text-muted">
            Structured engineering study across telecommunications systems and computer networking.
          </p>
        </div>

        <div class="lg:col-span-6 lg:col-start-7">
          <div class="divide-y divide-hairline border-y border-hairline">
            <article
              v-for="(item, idx) in items"
              :key="item.id"
              class="py-7 first:pt-6 last:pb-6 sm:py-8"
            >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p
                  :class="[
                    'mono-label',
                    item.current ? 'text-accent' : 'text-muted',
                  ]"
                >
                  {{ String(idx + 1).padStart(2, '0') }} · {{ item.current ? 'Current Degree' : 'Vocational Program' }}
                </p>

                <span class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-muted tabular-nums">
                  <Icon icon="ph:graduation-cap" width="15" height="15" class="text-accent" aria-hidden="true" />
                  <span>{{ item.period }}</span>
                </span>
              </div>

              <h3 class="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                {{ item.institution }}
              </h3>

              <p class="mt-1.5 text-base font-medium text-ink">
                {{ item.credential }}
              </p>

              <p class="mt-3 text-base leading-relaxed text-muted">
                Focus: {{ item.focus }}
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
