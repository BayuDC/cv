<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { NavItem, SectionId } from '~/types/cv';

const props = defineProps<{
  items: NavItem[];
  activeSection: SectionId;
  brandName: string;
  location: string;
}>();

const emit = defineEmits<{
  (e: 'navigate', id: SectionId): void;
}>();

const isMobileMenuOpen = ref(false);

function onToggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
}

function onSelectSection(id: SectionId) {
  isMobileMenuOpen.value = false;
  emit('navigate', id);
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40">
    <div class="border-b border-hairline bg-[#0e0f12cc] backdrop-blur-md">
      <div class="editorial-wrap relative flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <a
          href="#main-content"
          class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:text-accent-ink"
        >
          Skip to content
        </a>

        <a
          href="#profile"
          class="group inline-flex min-h-11 min-w-0 shrink items-center gap-2.5 text-ink transition-colors duration-150 hover:text-accent"
          @click.prevent="onSelectSection('profile')"
        >
          <span class="font-display truncate text-lg font-bold tracking-[-0.02em] text-ink group-hover:text-accent">
            {{ props.brandName }}
          </span>
        </a>

        <nav aria-label="Primary sections" class="hidden lg:block">
          <ul class="flex items-center gap-6">
            <li v-for="item in props.items" :key="item.id">
              <a
                :href="`#${item.id}`"
                :aria-current="props.activeSection === item.id ? 'location' : undefined"
                class="nav-mono-link whitespace-nowrap text-muted"
                @click.prevent="onSelectSection(item.id)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            class="hidden min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-accent transition-colors duration-150 hover:text-ink sm:inline-flex"
            @click.prevent="onSelectSection('contact')"
          >
            <span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            class="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-hairline-strong bg-ground text-ink transition-colors duration-150 hover:border-accent hover:text-accent lg:hidden"
            @click="onToggleMobileMenu"
          >
            <Icon
              :icon="isMobileMenuOpen ? 'ph:x' : 'ph:list'"
              width="20"
              height="20"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>

    <nav
      v-if="isMobileMenuOpen"
      id="mobile-nav"
      aria-label="Mobile section navigation"
      class="fixed inset-x-0 top-16 z-40 flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto bg-ground px-6 py-8 sm:top-[4.5rem] sm:h-[calc(100dvh-4.5rem)] sm:px-10 lg:hidden"
    >
      <ul class="divide-y divide-hairline border-t border-b border-hairline">
        <li v-for="(item, idx) in props.items" :key="item.id">
          <a
            :href="`#${item.id}`"
            :aria-current="props.activeSection === item.id ? 'location' : undefined"
            :class="[
              'flex min-h-14 items-center justify-between gap-4 transition-colors duration-150',
              props.activeSection === item.id ? 'text-accent' : 'text-ink hover:text-accent',
            ]"
            @click.prevent="onSelectSection(item.id)"
          >
            <span class="flex items-center gap-4">
              <span class="font-mono text-xs text-subtle tabular-nums">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>
              <span class="font-display text-xl font-semibold tracking-[-0.02em]">
                {{ item.label }}
              </span>
            </span>
            <Icon icon="ph:arrow-right" width="18" height="18" aria-hidden="true" />
          </a>
        </li>
      </ul>

      <div class="mt-8 space-y-4">
        <a
          href="#contact"
          class="btn-pill btn-pill--accent w-full"
          @click.prevent="onSelectSection('contact')"
        >
          Get in Touch
        </a>
        <p class="mono-label text-center text-muted">
          {{ props.location }}
        </p>
      </div>
    </nav>
  </header>
</template>

<style scoped></style>
