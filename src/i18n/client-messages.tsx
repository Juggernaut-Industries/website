import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import type { Messages } from './messages';
import type { Locale } from './routing';

function sharedMessages(messages: Messages) {
  const { Header, Footer, SiteData, Cta, Forms, Loader, Error, NotFound, NewsCard, Button, Sheet, Accordion } = messages;
  return { Header, Footer, SiteData, Cta, Forms, Loader, Error, NotFound, NewsCard, Button, Sheet, Accordion };
}

export async function ClientMessages({
  locale,
  namespaces = [],
  children,
}: {
  locale: Locale;
  namespaces?: (keyof Messages)[];
  children: React.ReactNode;
}) {
  const messages = await getMessages({ locale });
  const scoped = Object.fromEntries(namespaces.map((name) => [name, messages[name]]));

  return (
    <NextIntlClientProvider locale={locale} messages={{ ...sharedMessages(messages), ...scoped }}>
      {children}
    </NextIntlClientProvider>
  );
}
