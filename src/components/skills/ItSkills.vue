<template>
  <section class="mt-6 grid grid-cols-1 gap-4">
    <h2 class="text-lg font-semibold">{{ t('title') }}</h2>

    <Card v-for="(skill, i) in itSkills" :key="i">
      <CardHeader>
        <CardTitle>{{ skill.title }}</CardTitle>
      </CardHeader>
      <CardContent v-if="skill.content">
        <ul>
          <li v-for="(content, j) in skill.content" :key="j">
            <span v-if="typeof content === 'string'">{{ content }}</span>
            <template v-else>
              <span>{{ content.title }}</span>
              <div v-if="content.content">
                <Badge
                  v-for="(subcontent, k) in content.content"
                  :key="k"
                  variant="outline"
                  class="mx-1"
                >
                  {{ subcontent }}
                </Badge>
              </div>
            </template>
          </li>
        </ul>
      </CardContent>
    </Card>
  </section>
</template>

<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';
import { useI18n } from 'vue-i18n';
import { IT_SKILL_KEYS, messages } from 'profile/me/it_skills';
import { computed } from 'vue';

const { t } = useI18n({
  useScope: 'isolated',
  messages: {
    en: {
      title: 'Personal skills',
    },
    it: {
      title: 'Competenze personali',
    },
  },
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages,
});

const itSkills = computed(() => IT_SKILL_KEYS.map((skill) => tm(skill)));
</script>
