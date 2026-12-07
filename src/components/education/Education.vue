<template>
  <section class="mt-6 grid grid-cols-1 gap-4">
    <h2 class="text-lg font-semibold">{{ t('title') }}</h2>
    <Card v-for="(education, i) in tm('education')" :key="i">
      <CardHeader>
        <CardTitle><MaybeLink :link="education.corso" /></CardTitle>
        <CardDescription>{{ education.periodo }}</CardDescription>
      </CardHeader>
      <CardContent><MaybeLink :link="education.istituto" /></CardContent>
    </Card>
  </section>
</template>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useI18n } from 'vue-i18n';
import { messages as ed } from 'profile/me/education';
import MaybeLink from '../MaybeLink.vue';

const { t } = useI18n({
  useScope: 'isolated',
  messages: {
    en: {
      title: 'Education and Training',
    },
    it: {
      title: 'Istruzione e formazione',
    },
  },
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages: ed,
});
</script>
