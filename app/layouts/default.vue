<script setup lang="ts">
import { cvData } from '~/data/cv';
import type { SectionId } from '~/types/cv';

const navSectionIds: SectionId[] = ['profile', ...cvData.nav.map((item) => item.id), 'contact'];
const { activeSection, scrollToSection, initScrollSpy } = useScrollSpy(navSectionIds);

let cleanupScrollSpy = () => {};

onMounted(() => {
  cleanupScrollSpy = initScrollSpy();
});

onUnmounted(() => {
  cleanupScrollSpy();
});

function onNavigate(id: SectionId) {
  scrollToSection(id);
}
</script>

<template>
  <div class="min-h-dvh bg-ground text-ink">
    <SiteHeader
      :items="cvData.nav"
      :active-section="activeSection"
      :brand-name="cvData.profile.brandName"
      :location="cvData.profile.location"
      @navigate="onNavigate"
    />

    <slot />

    <ContactFooter
      :full-name="cvData.profile.fullName"
      :brand-name="cvData.profile.brandName"
      :availability-note="cvData.contact.availabilityNote"
      :links="cvData.contact.links"
    />
  </div>
</template>

<style scoped></style>
