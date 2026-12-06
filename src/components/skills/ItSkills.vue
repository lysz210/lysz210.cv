<template>
  It Skills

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
            <ul
              v-if="content.content"
              class="flex list-none flex-wrap items-center gap-x-2"
            >
              <li
                v-for="(subcontent, k) in content.content"
                :key="k"
                class="after:ml-2 after:content-['-'] last:after:content-none"
              >
                {{ subcontent }}
              </li>
            </ul>
          </template>
        </li>
      </ul>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useI18n } from 'vue-i18n';
import { IT_SKILL_KEYS, messages } from 'profile/me/it_skills';
import { computed } from 'vue';

const { tm } = useI18n({
  useScope: 'isolated',
  messages,
});

const itSkills = computed(() => IT_SKILL_KEYS.map((skill) => tm(skill)));
</script>
