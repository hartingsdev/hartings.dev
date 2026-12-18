import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://hartings.dev',
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: 'light-dark()' },
  },
});
