import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, fn, userEvent } from 'storybook/test'
import { i18n } from '../i18n'
import DownloadPdfBtn from './DownloadPdfBtn.vue'

const meta = {
  title: 'Cv/DownloadPdfBtn',
  component: DownloadPdfBtn,
  tags: ['autodocs'],
  argTypes: {
    showLabel: {
      control: 'boolean',
      description: 'Toggle visible text label alongside the download icon',
    },
  },
  args: {
    showLabel: true,
    onClick: fn((e: MouseEvent) => {
      e.preventDefault()
    }),
  },
} satisfies Meta<typeof DownloadPdfBtn>

export default meta
type Story = StoryObj<typeof meta>

export const Download: Story = {
  play: async ({ canvas, args }) => {
    const link = canvas.getByRole('link', { name: /download/i })

    await expect(link).toHaveAttribute(
      'href',
      'https://lysz210.github.io/profile/i18n/en/cv.pdf',
    )
    await expect(link).toHaveAttribute(
      'title',
      'Link to download the Curriculum in PDF',
    )

    await userEvent.click(link)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const IconOnly: Story = {
  args: {
    showLabel: false,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: /download/i })

    await expect(link).toHaveAttribute(
      'href',
      'https://lysz210.github.io/profile/i18n/en/cv.pdf',
    )
    await expect(link.textContent?.trim()).toBe('')
  },
}

export const LanguageSwitcher: Story = {
  beforeEach: () => {
    i18n.global.locale.value = 'en'
    return () => {
      i18n.global.locale.value = 'en'
    }
  },
  render: (args) => ({
    components: { DownloadPdfBtn },
    setup() {
      const toggleLocale = () => {
        i18n.global.locale.value =
          i18n.global.locale.value === 'en' ? 'it' : 'en'
      }
      return { args, i18n, toggleLocale }
    },
    template: `
      <div class="flex items-center gap-4">
        <DownloadPdfBtn v-bind="args" />
        <button
          type="button"
          class="rounded border px-3 py-1.5 text-sm"
          @click="toggleLocale"
        >
          Switch i18n ({{ i18n.global.locale.value.toUpperCase() }})
        </button>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const toggleBtn = canvas.getByRole('button', { name: /switch i18n/i })
    const link = canvas.getByRole('link', { name: /download/i })

    // Initial state: English
    await expect(link).toHaveAttribute(
      'href',
      'https://lysz210.github.io/profile/i18n/en/cv.pdf',
    )

    // Switch global vue-i18n locale to Italian
    await userEvent.click(toggleBtn)

    await expect(
      canvas.getByRole('link', { name: /scarica cv/i }),
    ).toHaveAttribute(
      'href',
      'https://lysz210.github.io/profile/i18n/it/cv.pdf',
    )
  },
}