import type { SupportedLocale } from '@/i18n';

const en = {
  label: 'Download',
  title: 'Link to download the Curriculum in PDF',
};

export type DownloadPdfBtnMessages = typeof en;

export const messages: Record<SupportedLocale, DownloadPdfBtnMessages> = {
  en,
  it: {
    label: 'Scarica CV',
    title: 'Link per scaricare il Curriculum in PDF',
  },
};
