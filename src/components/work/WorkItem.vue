<template>
  <TraceCollapsible v-if="work.attivita">
    <TraceCollapsibleTrigger>
      <WorkHeader
        :periodo="work.periodo"
        :ruolo="work.ruolo"
        :azienda="work.azienda"
      />
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>
      <ul>
        <li v-for="attivita in work.attivita" :key="attivita">
          {{ attivita }}
        </li>
      </ul>
    </TraceCollapsibleContent>
  </TraceCollapsible>
  <WorkHeader
    v-else
    :periodo="work.periodo"
    :ruolo="work.ruolo"
    :azienda="work.azienda"
  />
</template>

<script setup lang="ts">
import WorkHeader from './WorkHeader.vue';
import { type WorkExperienceItem } from 'profile/me/work_experience';
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
} from '@/components/ui/trace';
withDefaults(
  defineProps<{
    work: WorkExperienceItem;
  }>(),
  {},
);
</script>
