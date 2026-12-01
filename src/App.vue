<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="text-xl font-bold tracking-tight text-gray-900">
          My CV local testing page
        </div>
        <nav class="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Button as-child @click="locale = locale === 'en' ? 'it' : 'en'">
            <a href="#" class="hover:text-gray-900 transition-colors">{{ locale }}</a>
          </Button>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Cv />
    </main>
  </div>
</template>

<script setup lang="ts">
import Cv from '@/Cv.vue';

import { useI18n } from 'vue-i18n'

const { locale } = useI18n({ useScope: 'global' })
</script>
