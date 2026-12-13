<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { ProjectItem } from '~/types/cv';

defineProps<{
  items: ProjectItem[];
}>();

const hoveredProject = ref<ProjectItem | null>(null);
const previewPos = reactive({ x: 0, y: 0 });
const expandedId = ref<string | null>(null);

const PREVIEW_WIDTH = 560;
const PREVIEW_HEIGHT = 315;
const VIEWPORT_PAD = 20;

function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0');
}

function updatePreviewPosition(event: PointerEvent) {
  if (typeof window === 'undefined') {
    return;
  }

  const maxX = window.innerWidth - PREVIEW_WIDTH - VIEWPORT_PAD;
  const maxY = window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_PAD;

  // Offset slightly right and vertically centered around cursor so title & links stay clickable
  const desiredX = event.clientX + 28;
  const desiredY = event.clientY - PREVIEW_HEIGHT * 0.55;

  previewPos.x = Math.max(VIEWPORT_PAD, Math.min(desiredX, maxX));
  previewPos.y = Math.max(VIEWPORT_PAD, Math.min(desiredY, maxY));
}

function onRowPointerEnter(project: ProjectItem, event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !project.previewImage) {
    return;
  }
  hoveredProject.value = project;
  updatePreviewPosition(event);
}

function onRowPointerMove(project: ProjectItem, event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !project.previewImage) {
    return;
  }
  if (hoveredProject.value?.id !== project.id) {
    hoveredProject.value = project;
  }
  updatePreviewPosition(event);
}

function onRowPointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') {
    return;
  }
  hoveredProject.value = null;
}

function toggleMobilePreview(id: string) {
  expandedId.value = expandedId.value === id ? null : id;
}
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="border-b border-hairline bg-ground py-20 sm:py-28"
  >
    <div class="editorial-wrap">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        <!-- Right editorial rail (top on mobile, right on desktop) -->
        <div class="lg:sticky lg:top-28 lg:order-2 lg:col-span-4">
          <p class="mono-label text-accent">
            Projects
          </p>

          <h2
            id="projects-heading"
            class="mt-4 font-display text-[3.1rem] font-extrabold leading-[0.93] tracking-[-0.045em] text-ink sm:text-[4rem] lg:text-[4.25rem] xl:text-[4.65rem]"
          >
            Things I've
            <br>
            worked on.
          </h2>
        </div>

        <!-- Left ruled editorial ledger (below heading on mobile, left on desktop) -->
        <div class="lg:order-1 lg:col-span-8">
          <div class="divide-y divide-hairline border-t border-b border-t-ink/85 border-b-hairline">
            <article
              v-for="(project, index) in items"
              :key="project.id"
              class="group grid grid-cols-1 items-start gap-y-3 py-8 transition-colors duration-150 sm:grid-cols-[4rem_minmax(0,1fr)_8.5rem] sm:gap-x-5 sm:py-9 lg:grid-cols-[4.5rem_minmax(0,1fr)_9.5rem] lg:gap-x-6"
              @pointerenter="onRowPointerEnter(project, $event)"
              @pointermove="onRowPointerMove(project, $event)"
              @pointerleave="onRowPointerLeave($event)"
            >
              <!-- 01 / Index -->
              <span
                class="font-display text-[2.25rem] font-bold leading-none tracking-[-0.03em] text-subtle/80 tabular-nums transition-colors duration-150 group-hover:text-accent sm:text-[2.6rem]"
              >
                {{ formatIndex(index) }}
              </span>

              <!-- Title + Description (+ Links if populated) -->
              <div class="min-w-0">
                <h3
                  class="font-display text-[1.5rem] font-bold leading-[1.12] tracking-[-0.025em] text-ink transition-transform duration-150 group-hover:translate-x-1 sm:text-[1.75rem]"
                >
                  <a
                    v-if="project.demoUrl || project.repoUrl"
                    :href="project.demoUrl || project.repoUrl || undefined"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-baseline gap-2 hover:text-accent"
                  >
                    <span>{{ project.title }}</span>
                    <Icon
                      icon="ph:arrow-up-right"
                      width="16"
                      height="16"
                      class="shrink-0 text-subtle transition-colors duration-150 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                  <span v-else>{{ project.title }}</span>
                </h3>

                <p class="mt-2 text-sm leading-relaxed text-muted">
                  {{ project.description }}
                </p>

                <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    v-if="project.repoUrl"
                    :href="project.repoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted transition-colors duration-150 hover:text-accent"
                  >
                    <span>Repository</span>
                    <Icon icon="ph:arrow-up-right" width="12" height="12" aria-hidden="true" />
                  </a>
                  <a
                    v-if="project.demoUrl"
                    :href="project.demoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-colors duration-150 hover:text-ink"
                  >
                    <span>Live Demo</span>
                    <Icon icon="ph:arrow-up-right" width="12" height="12" aria-hidden="true" />
                  </a>

                  <!-- Mobile / touch tap-to-expand preview toggle -->
                  <button
                    v-if="project.previewImage"
                    type="button"
                    class="inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-accent hover:text-accent lg:hidden"
                    :aria-expanded="expandedId === project.id"
                    :aria-controls="`project-preview-${project.id}`"
                    @click="toggleMobilePreview(project.id)"
                  >
                    <span>{{ expandedId === project.id ? 'Hide Preview' : 'Preview' }}</span>
                    <Icon
                      icon="ph:caret-down"
                      width="12"
                      height="12"
                      class="transition-transform duration-150"
                      :class="{ 'rotate-180': expandedId === project.id }"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <!-- Year & Tech stack -->
              <div class="sm:pt-1.5 sm:text-right">
                <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-accent tabular-nums">
                  {{ project.year }}
                </p>
                <ul class="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] leading-snug tracking-[0.01em] text-muted/85 sm:mt-2 sm:flex-col sm:items-end sm:gap-y-0.5">
                  <li v-for="tech in project.techStack" :key="tech">
                    {{ tech }}
                  </li>
                </ul>
              </div>

              <!-- Mobile accordion preview panel -->
              <Transition name="accordion-preview">
                <div
                  v-if="project.previewImage && expandedId === project.id"
                  :id="`project-preview-${project.id}`"
                  class="col-span-full pt-3 lg:hidden"
                >
                  <div class="overflow-hidden border border-hairline-strong bg-surface">
                    <img
                      :src="project.previewImage"
                      :alt="`${project.title} preview`"
                      loading="lazy"
                      class="aspect-video w-full object-cover"
                    >
                  </div>
                </div>
              </Transition>
            </article>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop floating hover preview -->
    <Transition name="float-preview">
      <div
        v-if="hoveredProject?.previewImage"
        aria-hidden="true"
        class="pointer-events-none fixed top-0 left-0 z-50 hidden w-[560px] overflow-hidden border border-hairline-strong bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.68)] lg:block"
        :style="{
          transform: `translate3d(${previewPos.x}px, ${previewPos.y}px, 0)`,
        }"
      >
        <img
          :src="hoveredProject.previewImage"
          :alt="`${hoveredProject.title} preview`"
          class="block aspect-video w-full object-cover"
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
