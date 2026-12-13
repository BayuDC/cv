import type { SectionId } from '~/types/cv';

const HEADER_OFFSET_PX = 104;

export function useScrollSpy(sectionIds: readonly SectionId[]) {
  const activeSection = useState<SectionId>('active-section', () => sectionIds[0] ?? 'profile');

  function setActiveSection(id: SectionId) {
    activeSection.value = id;
  }

  function updateActiveFromScroll() {
    if (!import.meta.client) {
      return;
    }

    const scrollPosition = window.scrollY + HEADER_OFFSET_PX;
    const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    if (isNearBottom && sectionIds.length > 0) {
      const lastId = sectionIds[sectionIds.length - 1];
      if (lastId) {
        setActiveSection(lastId);
      }
      return;
    }

    let current: SectionId = sectionIds[0] ?? 'profile';
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (!element) {
        continue;
      }

      if (element.offsetTop <= scrollPosition) {
        current = id;
      }
    }

    setActiveSection(current);
  }

  function scrollToSection(id: SectionId) {
    if (!import.meta.client) {
      return;
    }

    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    setActiveSection(id);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  function initScrollSpy() {
    if (!import.meta.client) {
      return () => {};
    }

    let rafId = 0;
    function onScroll() {
      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        updateActiveFromScroll();
        rafId = 0;
      });
    }

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }

  return {
    activeSection,
    setActiveSection,
    scrollToSection,
    initScrollSpy,
  };
}
