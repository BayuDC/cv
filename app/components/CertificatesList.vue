<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { CertificateItem, CertificateModule } from '~/types/cv';

defineProps<{
  items: CertificateItem[];
}>();

const hoveredModule = ref<CertificateModule | null>(null);
const previewPos = reactive({ x: 0, y: 0 });
const expandedId = ref<string | null>(null);

const PREVIEW_WIDTH = 380;
const PREVIEW_HEIGHT = 257;
const VIEWPORT_PAD = 20;

function formatModuleIndex(index: number) {
  return String(index + 1).padStart(2, '0');
}

function updatePreviewPosition(event: PointerEvent) {
  if (typeof window === 'undefined') {
    return;
  }

  const maxX = window.innerWidth - PREVIEW_WIDTH - VIEWPORT_PAD;
  const maxY = window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_PAD;

  const desiredX = event.clientX + 28;
  const desiredY = event.clientY - PREVIEW_HEIGHT * 0.55;

  previewPos.x = Math.max(VIEWPORT_PAD, Math.min(desiredX, maxX));
  previewPos.y = Math.max(VIEWPORT_PAD, Math.min(desiredY, maxY));
}

function onRowPointerEnter(mod: CertificateModule, event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !mod.previewImage) {
    return;
  }
  hoveredModule.value = mod;
  updatePreviewPosition(event);
}

function onRowPointerMove(mod: CertificateModule, event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !mod.previewImage) {
    return;
  }
  if (hoveredModule.value?.id !== mod.id) {
    hoveredModule.value = mod;
  }
  updatePreviewPosition(event);
}

function onRowPointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') {
    return;
  }
  hoveredModule.value = null;
}

function toggleMobilePreview(id: string) {
  expandedId.value = expandedId.value === id ? null : id;
}
</script>

<template>
  <section
    id="certificates"
    aria-labelledby="certificates-heading"
    class="border-b border-hairline bg-ground py-16 sm:py-24"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="mono-label text-accent">
            Certificates
          </p>
          <h2
            id="certificates-heading"
            class="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            Verified credentials.
          </h2>
          <p class="mt-4 max-w-sm text-base leading-relaxed text-muted">
            Cisco Networking Academy coursework spanning enterprise networking, routing &amp; switching, wireless, and Linux fundamentals.
          </p>
        </div>

        <div class="space-y-6 lg:col-span-8">
          <article
            v-for="item in items"
            :key="item.id"
            class="border border-hairline-strong border-t-2 border-t-accent bg-surface"
          >
            <!-- Card header -->
            <div class="border-b border-hairline p-6 sm:p-8">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 mono-label text-accent">
                  <Icon icon="ph:certificate" width="16" height="16" aria-hidden="true" />
                  <span>{{ item.issuer }}</span>
                </span>

                <span class="font-mono text-xs uppercase tracking-[0.06em] text-muted tabular-nums">
                  {{ item.period }}
                </span>
              </div>

              <h3 class="mt-4 font-display text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-[1.85rem]">
                {{ item.title }}
              </h3>

              <p class="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {{ item.summary }}
              </p>
            </div>

            <!-- Completed modules ledger -->
            <ol class="divide-y divide-hairline">
              <li
                v-for="(mod, idx) in item.modules"
                :key="mod.id"
                class="group px-6 py-4 transition-colors duration-150 hover:bg-card/70 sm:px-8"
                @pointerenter="onRowPointerEnter(mod, $event)"
                @pointermove="onRowPointerMove(mod, $event)"
                @pointerleave="onRowPointerLeave($event)"
              >
                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div class="flex min-w-0 items-baseline gap-3.5">
                    <span
                      class="shrink-0 font-mono text-xs font-medium text-subtle tabular-nums transition-colors duration-150 group-hover:text-accent"
                    >
                      {{ formatModuleIndex(idx) }}
                    </span>
                    <span
                      class="font-display text-base font-semibold leading-snug tracking-[-0.015em] text-ink transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent sm:text-[1.0625rem]"
                    >
                      {{ mod.title }}
                    </span>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-3 pl-7 sm:justify-end sm:pl-0">
                    <span class="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs tracking-[0.03em] text-muted tabular-nums">
                      <Icon icon="ph:check" width="13" height="13" class="text-accent" aria-hidden="true" />
                      <span>{{ mod.completedAt }}</span>
                    </span>

                    <!-- Mobile / touch tap-to-expand preview toggle -->
                    <button
                      v-if="mod.previewImage"
                      type="button"
                      class="inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-accent hover:text-accent lg:hidden"
                      :aria-expanded="expandedId === mod.id"
                      :aria-controls="`cert-preview-${mod.id}`"
                      @click="toggleMobilePreview(mod.id)"
                    >
                      <span>{{ expandedId === mod.id ? 'Hide' : 'Preview' }}</span>
                      <Icon
                        icon="ph:caret-down"
                        width="12"
                        height="12"
                        class="transition-transform duration-150"
                        :class="{ 'rotate-180': expandedId === mod.id }"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <!-- Mobile accordion preview panel -->
                <Transition name="accordion-preview">
                  <div
                    v-if="mod.previewImage && expandedId === mod.id"
                    :id="`cert-preview-${mod.id}`"
                    class="pt-3.5 lg:hidden"
                  >
                    <div class="overflow-hidden border border-hairline-strong bg-card">
                      <img
                        :src="mod.previewImage"
                        :alt="`${mod.title} certificate`"
                        loading="lazy"
                        class="block aspect-[720/487] w-full object-cover"
                      >
                    </div>
                  </div>
                </Transition>
              </li>
            </ol>
          </article>
        </div>
      </div>
    </div>

    <!-- Desktop floating hover preview -->
    <Transition name="float-preview">
      <div
        v-if="hoveredModule?.previewImage"
        aria-hidden="true"
        class="pointer-events-none fixed top-0 left-0 z-50 hidden w-[380px] overflow-hidden border border-hairline-strong bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.68)] lg:block"
        :style="{
          transform: `translate3d(${previewPos.x}px, ${previewPos.y}px, 0)`,
        }"
      >
        <img
          :src="hoveredModule.previewImage"
          :alt="`${hoveredModule.title} certificate`"
          class="block aspect-[720/487] w-full object-cover"
        >
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.float-preview-enter-active,
.float-preview-leave-active {
  transition: opacity 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.float-preview-enter-from,
.float-preview-leave-to {
  opacity: 0;
}

.accordion-preview-enter-active,
.accordion-preview-leave-active {
  transition:
    opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.accordion-preview-enter-from,
.accordion-preview-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
