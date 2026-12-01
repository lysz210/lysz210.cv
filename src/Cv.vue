<template>
<div class="cv-content">
    <div>{{ t('name') }} {{ t('surname') }}</div>
</div>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { messages } from 'profile/me/personal_data'

const { t } = useI18n({
  useScope: 'isolated',
  messages,
})
</script>