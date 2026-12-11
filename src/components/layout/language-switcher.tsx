'use client';

import { Check, ChevronUp, Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { DropdownMenu } from 'radix-ui';
import { useState } from 'react';
import { getPathname, usePathname } from '@/i18n/navigation';
import { getDirection, localeNames, routing } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Footer');
  const [suffix, setSuffix] = useState('');

  return (
    <DropdownMenu.Root
      dir={getDirection(locale)}
      onOpenChange={(open) => {
        if (open) setSuffix(window.location.search + window.location.hash);
      }}
    >
      <DropdownMenu.Trigger
        aria-label={t('language', { language: localeNames[locale] })}
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-off-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-industrial-gold"
      >
        <Globe aria-hidden="true" className="size-4 text-industrial-gold" />
        <span lang={locale}>{localeNames[locale]}</span>
        <ChevronUp aria-hidden="true" className="size-3.5" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="top"
          align="end"
          sideOffset={8}
          collisionPadding={16}
          className="z-50 min-w-40 rounded-lg border border-white/15 bg-deep-navy p-1 shadow-xl"
        >
          {routing.locales.map((option) => (
            <DropdownMenu.Item key={option} asChild>
              <a
                href={getPathname({ href: pathname, locale: option }) + suffix}
                hrefLang={option}
                aria-current={option === locale ? 'true' : undefined}
                className="flex min-h-10 items-center justify-between gap-4 rounded px-3 py-2 text-sm text-off-white outline-none data-highlighted:bg-white/10"
              >
                <span lang={option} dir={getDirection(option)}>{localeNames[option]}</span>
                {option === locale && <Check aria-hidden="true" className="size-4 text-industrial-gold" />}
              </a>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
