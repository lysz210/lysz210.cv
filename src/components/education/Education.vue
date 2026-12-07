<template>
  <div>Education</div>
  <Card v-for="(education, i) in tm('education')" :key="i">
    <CardHeader>
      <CardTitle><MaybeLink :link="education.corso" /></CardTitle>
      <CardDescription>{{ education.periodo }}</CardDescription>
    </CardHeader>
    <CardContent><MaybeLink :link="education.istituto" /></CardContent>
  </Card>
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

const { tm } = useI18n({
  useScope: 'isolated',
  messages: ed,
});
</script>
