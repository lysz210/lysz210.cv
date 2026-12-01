<template>
  <div class="flex min-h-screen flex-col bg-gray-50 text-gray-900">
    <!-- Header -->
    <header class="border-b border-gray-200 bg-white">
      <div
        class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div class="text-xl font-bold tracking-tight text-gray-900">
          My CV local testing page
        </div>
        <nav class="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Button as-child @click="locale = locale === 'en' ? 'it' : 'en'">
            <a href="#" class="transition-colors hover:text-gray-900">{{
              locale
            }}</a>
          </Button>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Cv />
    </main>
  </div>
</template>

<script setup lang="ts">
import { Button } from './components/ui/button';
import Cv from '@/Cv.vue';

import { useI18n } from 'vue-i18n';

const { locale } = useI18n({ useScope: 'global' });
</script>
