import { addCollection } from '@iconify/vue';
import { phosphorIcons } from '~/data/phosphorIcons';

export default defineNuxtPlugin(() => {
  addCollection(phosphorIcons);
});
