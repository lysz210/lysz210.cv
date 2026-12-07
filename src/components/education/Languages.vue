<template>
  <section class="mt-6 grid grid-cols-1 gap-4">
    <h2 class="text-lg font-semibold">{{ t('title') }}</h2>
    <Card>
      <CardContent>
        <span class="font-semibold">{{ languages.motherTongue }}</span>:
        <span>{{ t('nativeTongue') }}</span>
      </CardContent>
      <CardContent v-for="other in languages.others" :key="other.name">
        <span class="font-semibold">{{ other.name }}</span>:
        <Badge variant="secondary" class="text-base"
          ><MessageCircleText />{{ other.parlato }}</Badge
        >
        <Badge variant="secondary" class="text-base"
          ><ClipboardPen /> {{ other.scritto }}</Badge
        >
      </CardContent>
    </Card>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages } from 'profile/me/education';
import { computed } from 'vue';
import { ClipboardPen, MessageCircleText } from '@lucide/vue';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

const { t } = useI18n({
  useScope: 'isolated',
  messages: {
    en: {
      title: 'Languages',
      nativeTongue: 'Native speaker',
    },
    it: {
      title: 'Lingue',
      nativeTongue: 'Madre lingua',
    },
  },
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages,
});

const languages = computed(() => tm('languages'));
</script>
