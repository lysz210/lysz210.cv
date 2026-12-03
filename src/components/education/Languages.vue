<template>
    <div>{{ t('title') }}</div>
    <dl>
        <dt>{{ languages.motherTongue }}</dt>
        <dd>{{ t('notiveTongue') }}</dd>
        <template v-for="other in languages.others" :key="other.name">
            <dt>{{ other.name }}</dt>
            <dd>
                <MessageCircleText class="inline-block size-4" />{{ other.parlato }} / <ClipboardPen class="inline-block size-4" /> {{ other.scritto }}</dd>
        </template>
    </dl>

</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages } from 'profile/me/education'
import { computed } from 'vue';
import { ClipboardPen, MessageCircleText } from '@lucide/vue';

const { t } = useI18n({
    useScope: 'isolated',
    messages: {
        en: {
            title: "Languages",
            notiveTongue: 'Native speaker'
        },
        it: {
            title: 'Lingue',
            nativeTongue: 'Madre lingua'
        }
    }
})

const { tm } = useI18n({
    useScope: 'isolated',
    messages
})

const languages = computed(() => tm('languages'))

</script>