<template>
  <Button as-child :size="showLabel ? 'default' : 'icon'">
    <a
      :href="`https://lysz210.github.io/profile/i18n/${locale}/cv.pdf`"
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
import { useI18n } from 'vue-i18n'
import { Download } from '@lucide/vue'
import Button from './ui/button/Button.vue'
import { messages } from './DownloadPdfBtn.i18n'

interface Props {
  showLabel?: boolean
}

withDefaults(defineProps<Props>(), {
  showLabel: true,
})

const { t, locale } = useI18n({
  useScope: 'local',
  messages,
})
</script>