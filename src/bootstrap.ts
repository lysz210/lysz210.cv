import { createApp } from 'vue';
import App from './App.vue';
import './styles/globals.css';
import { i18n } from './i18n';

createApp(App)
    .use(i18n)
    .mount('#root');
