<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { ContactLinkItem } from '~/types/cv';

defineProps<{
  fullName: string;
  brandName: string;
  availabilityNote: string;
  links: ContactLinkItem[];
}>();
</script>

<template>
  <footer
    id="contact"
    aria-labelledby="contact-heading"
    class="bg-ground pt-16 pb-10 text-ink sm:pt-24"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <p class="mono-label text-accent">
            Contact
          </p>

          <h2
            id="contact-heading"
            class="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Start a conversation.
          </h2>

          <p class="mt-4 max-w-md text-base leading-relaxed text-muted">
            {{ availabilityNote }}
          </p>
        </div>

        <div class="lg:order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <div class="divide-y divide-hairline border border-hairline bg-surface">
            <article
              v-for="item in links"
              :key="item.id"
              class="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2.5">
                  <Icon :icon="item.icon" width="17" height="17" class="text-accent" aria-hidden="true" />
                  <h3 class="mono-label text-ink">
                    {{ item.label }}
                  </h3>
                </div>
                <p class="mt-1.5 break-words text-sm text-muted">
                  {{ item.value }}
                </p>
              </div>

              <div class="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  :href="item.href"
                  :target="item.id === 'email' ? undefined : '_blank'"
                  :rel="item.id === 'email' ? undefined : 'noopener noreferrer'"
                  class="hairline-link font-mono text-xs uppercase tracking-[0.06em] text-ink"
                >
                  <span>{{ item.id === 'email' ? 'Email' : 'Open' }}</span>
                  <Icon icon="ph:arrow-up-right" width="14" height="14" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

        </div>
      </div>

      <div class="mt-16 overflow-hidden border-t border-hairline pt-10">
        <p
          aria-hidden="true"
          class="select-none font-display text-[clamp(2.25rem,8.4vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-white/[0.06] text-center"
        >
          {{ fullName }}
        </p>

        <div class="mt-8 border-t border-hairline pt-6 text-center">
          <p class="font-mono text-xs tracking-[0.04em] text-muted">
            Built with ❤️ by {{ brandName }}
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped></style>
