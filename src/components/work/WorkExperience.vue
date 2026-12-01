<template>
  <div>
    Work Exper
    <Trace>
      <WorkItem v-for="work in experiences" :key="work.from" :work="work">
      </WorkItem>
    </Trace>
  </div>
</template>

<script setup lang="ts">
import { Trace } from '@/components/ui/trace';
import WorkItem from './WorkItem.vue';
import { useI18n } from 'vue-i18n';
import {
  messages as we,
  WORK_EXPERIENCE_KEYS,
} from 'profile/me/work_experience';
import { computed } from 'vue';

const { tm } = useI18n({
  useScope: 'isolated',
  messages: we,
});

const experiences = computed(() => WORK_EXPERIENCE_KEYS.map(tm));
</script>
