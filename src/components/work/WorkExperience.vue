<template>
  <section class="mt-6 grid grid-cols-1 gap-4">
    <h2 class="text-lg font-semibold">{{ t('title') }}</h2>
    <Card v-for="work in experiences" :key="work.from" :work="work">
      <CardHeader>
        <CardTitle>{{ work.ruolo }}</CardTitle>
        <CardDescription
          ><MaybeLink :link="work.azienda.link || work.azienda.name"
        /></CardDescription>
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
  </section>
</template>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useI18n } from 'vue-i18n';
import {
  messages as we,
  WORK_EXPERIENCE_KEYS,
} from 'profile/me/work_experience';
import { computed } from 'vue';
import MaybeLink from '../MaybeLink.vue';

const { t } = useI18n({
  useScope: 'isolated',
  messages: {
    en: {
      title: 'Work experience',
    },
    it: {
      title: 'Esperienze professionali',
    },
  },
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages: we,
});

const experiences = computed(() => WORK_EXPERIENCE_KEYS.map(tm));
</script>
