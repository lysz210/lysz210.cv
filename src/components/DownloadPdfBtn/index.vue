<template>
  <Button as-child :size="showLabel ? 'default' : 'icon'">
    <a
      :href="cvUrl"
      target="_blank"
      rel="noopener noreferrer"
      :title="t('title')"
      :aria-label="showLabel ? undefined : t('label')"
    >
      <Download aria-hidden="true" />
      <span v-if="showLabel">{{ t('label') }}</span>
    </a>
  </Button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { Download } from '@lucide/vue';
import Button from '../ui/button/Button.vue';
import { messages } from './i18n';
import { messages as personalData } from 'profile/me/personal_data';
import resolvePublicPath from 'profile/resolvePublicPath';
import { computed } from 'vue';

interface Props {
  showLabel?: boolean;
}

withDefaults(defineProps<Props>(), {
  showLabel: true,
});

const { t } = useI18n({
  useScope: 'isolated',
  messages,
});

const { t: tpi } = useI18n({
  useScope: 'isolated',
  messages: personalData,
});

const cvUrl = computed(() => {
  const url = new URL(resolvePublicPath(tpi('cvFilename')));
  return url.toString();
});
</script>
