<template>
  <div>
    Work Exper
    <Card v-for="work in experiences" :key="work.from" :work="work">
      <CardHeader>
        <CardTitle>{{ work.ruolo }}</CardTitle>
        <CardDescription><MaybeLink :link="work.azienda.link || work.azienda.name" /></CardDescription>
      </CardHeader>
      <CardContent v-if="work.attivita">
        <ul>
        <li v-for="attivita in work.attivita" :key="attivita">
          {{ attivita }}
        </li>
      </ul>
      </CardContent>
      <CardFooter>
        <p>{{ work.periodo }}</p>
      </CardFooter>
    </Card>
  </div>
</template>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useI18n } from 'vue-i18n';
import {
  messages as we,
  WORK_EXPERIENCE_KEYS,
} from 'profile/me/work_experience';
import { computed } from 'vue';
import MaybeLink from '../MaybeLink.vue';
import CardFooter from '../ui/card/CardFooter.vue';

const { tm } = useI18n({
  useScope: 'isolated',
  messages: we,
});

const experiences = computed(() => WORK_EXPERIENCE_KEYS.map(tm));
</script>
