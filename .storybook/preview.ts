import { setup, type Preview } from 'storybook-vue3-rsbuild';
import '../src/styles/globals.css'
import { i18n } from '../src/i18n'


setup((app) => {
  app.use(i18n)
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
