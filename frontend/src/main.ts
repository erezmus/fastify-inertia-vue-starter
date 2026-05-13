import { createApp, h, type DefineComponent } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import './styles.css';

const pages = import.meta.glob<DefineComponent>('./pages/**/*.vue');

createInertiaApp({
  resolve: async (name) => {
    const loader = pages[`./pages/${name}.vue`];
    if (!loader) throw new Error(`Unknown page: ${name}`);
    return (await loader()).default;
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .mount(el);
  },
});
