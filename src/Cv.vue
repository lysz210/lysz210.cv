<template>
  <div class="cv-content">
    <div>{{ t('name') }} {{ t('surname') }}</div>

    <WorkExperience />
    <Education />
    <Languages />
    <ItSkills />
  </div>
</template>
<script setup lang="ts">
import './styles/remote.css';
import { WorkExperience } from './components/work';
import { Education, Languages } from './components/education';
import { ItSkills } from './components/skills';
import { useI18n } from 'vue-i18n';

import { messages } from 'profile/me/personal_data';

const { t } = useI18n({
  useScope: 'isolated',
  messages,
});
</script>
