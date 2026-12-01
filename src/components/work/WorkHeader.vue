<template>
  <TraceLine>
    <TraceTitle>
      <p class="w-full">{{ periodo }}</p>

      <p>{{ ruolo }}</p>
      <MaybeLink :link="azienda.link || azienda.name || ''" />
    </TraceTitle>
  </TraceLine>
</template>

<script setup lang="ts">
import MaybeLink from '../MaybeLink.vue';
import { type CompanyInfo } from 'profile/me/work_experience';
import { TraceLine, TraceTitle } from '@/components/ui/trace';
withDefaults(
  defineProps<{
    periodo: string;
    ruolo: string;
    azienda: CompanyInfo;
  }>(),
  {},
);
</script>
