<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { SkillGroup } from '~/types/cv';

defineProps<{
  groups: SkillGroup[];
}>();
</script>

<template>
  <section
    id="skills"
    aria-labelledby="skills-heading"
    class="border-b border-black/20 bg-accent py-16 text-accent-ink sm:py-24"
  >
    <div class="editorial-wrap">
      <div class="flex flex-col gap-5 border-b border-accent-ink pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="skills-heading"
          class="max-w-4xl font-display text-[clamp(2.45rem,6.2vw,5.15rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-accent-ink"
        >
          Technical &amp; Soft Capabilities.
        </h2>

        <p class="shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">
         Skills
        </p>
      </div>

      <div class="grid grid-cols-1 gap-x-10 gap-y-12 pt-10 md:grid-cols-2 lg:grid-cols-3 sm:gap-x-12 sm:gap-y-14 sm:pt-12">
        <article
          v-for="(group, idx) in groups"
          :key="group.id"
          class="flex flex-col"
        >
          <p class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink/75 tabular-nums">
            <Icon :icon="group.icon" width="15" height="15" aria-hidden="true" />
            <span>{{ String(idx + 1).padStart(2, '0') }} · {{ group.kind }}</span>
          </p>

          <h3 class="mt-3 font-display text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-accent-ink sm:text-[1.75rem]">
            {{ group.title }}
          </h3>

          <ul class="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[15px] leading-[1.6] text-accent-ink/85">
            <li 
              v-for="(item, itemIdx) in group.items"
              :key="item"
              class="inline-flex items-center"
            >
              <span class="font-medium">{{ item }}</span>
              <span
                v-if="itemIdx < group.items.length - 1"
                aria-hidden="true"
                class="ml-2 text-accent-ink/40"
              >
                /
              </span>
            </li>
          </ul>

        </article>
      </div>

    </div>
  </section>
</template>

<style scoped></style>
