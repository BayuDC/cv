<script setup lang="ts">
import { cvData } from '~/data/cv';
import type { SectionId } from '~/types/cv';

const { scrollToSection } = useScrollSpy([
  'profile',
  ...cvData.nav.map((item) => item.id),
  'contact',
]);

const runtimeConfig = useRuntimeConfig();
const siteUrl = runtimeConfig.public.siteUrl.replace(/\/+$/, '');
const shareImageUrl = siteUrl ? `${siteUrl}/share.jpg` : '/share.jpg';

useSeoMeta({
  title: `${cvData.profile.fullName} — ${cvData.profile.headline}`,
  ogTitle: `${cvData.profile.fullName} — ${cvData.profile.headline}`,
  description: cvData.profile.tagline,
  ogDescription: cvData.profile.tagline,
  ogType: 'profile',
  ogUrl: siteUrl || undefined,
  ogImage: shareImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${cvData.profile.fullName} — ${cvData.profile.headline}`,
  twitterCard: 'summary_large_image',
  twitterImage: shareImageUrl,
  robots: 'index, follow',
});

function onNavigate(id: SectionId) {
  scrollToSection(id);
}
</script>

<template>
  <main id="main-content">
    <HeroProfile
      :profile="cvData.profile"
      :ticker-items="cvData.tickerItems"
      @navigate="onNavigate"
    />
    <AboutEditorial :about="cvData.about" />
    <EducationTimeline :items="cvData.education" />
    <SkillsMatrix :groups="cvData.skills" />
    <ExperienceList :items="cvData.experience" @navigate="onNavigate" />
    <ProjectsGrid :items="cvData.projects" />
    <CertificatesList :items="cvData.certificates" />
  </main>
</template>

<style scoped></style>
