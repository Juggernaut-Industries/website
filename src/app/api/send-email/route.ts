import { NextRequest, NextResponse } from 'next/server';
import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { localeHeader, routing } from '@/i18n/routing';
import { 
  sendContactFormEmail, 
  sendCareerApplicationEmail, 
  sendContactConfirmationEmail, 
  sendCareerConfirmationEmail,
  sendNewsletterSubscriptionEmail
} from '@/lib/email';

export async function POST(request: NextRequest) {
  const requested = request.headers.get(localeHeader);
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: 'Forms' });

  try {
    const contentType = request.headers.get('content-type') || '';

    // ─── Career form (multipart/form-data with file upload) ───
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();

      const firstName = formData.get('firstName') as string;
      const lastName = formData.get('lastName') as string;
      const email = formData.get('email') as string;
      const phone = formData.get('phone') as string;
      const address = formData.get('address') as string;
      const gender = formData.get('gender') as string;
      const education = formData.get('education') as string;
      const position = formData.get('position') as string;
      const recentRole = formData.get('recentRole') as string;
      const message = formData.get('message') as string;
      const cv = formData.get('cv') as File | null;

      // Validate required fields
      if (!firstName || !lastName || !email || !phone || !position || !message) {
        return NextResponse.json(
          { error: t('required') },
          { status: 400 }
        );
      }

      // Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json(
          { error: t('invalidEmail') },
          { status: 400 }
        );
      }

      // Prepare CV attachment if present
      let cvAttachment: { filename: string; content: Buffer; contentType: string } | undefined;
      if (cv && cv.size > 0) {
        const buffer = Buffer.from(await cv.arrayBuffer());
        cvAttachment = {
          filename: cv.name,
          content: buffer,
          contentType: cv.type,
        };
      }

      const sent = await sendCareerApplicationEmail(
        { firstName, lastName, email, phone, address, gender, education, position, recentRole, message },
        cvAttachment
      );

      if (!sent) {
        return NextResponse.json(
          { error: t('careerError') },
          { status: 500 }
        );
      }

      // Send confirmation to applicant
      await sendCareerConfirmationEmail(email, firstName, position, locale);

      return NextResponse.json(
        { success: true, message: t('careerSuccess') },
        { status: 200 }
      );
    }

    // ─── Contact or Newsletter form (JSON) ───
    const body = await request.json();
    const { name, email, phone, company, service, message, formType } = body;

    // Handle Newsletter Subscription
    if (formType === 'newsletter') {
      if (!email) {
        return NextResponse.json(
          { error: t('newsletterEmailRequired') },
          { status: 400 }
        );
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json(
          { error: t('invalidEmail') },
          { status: 400 }
        );
      }

      const sent = await sendNewsletterSubscriptionEmail(email, locale);

      if (!sent) {
        return NextResponse.json(
          { error: t('newsletterError') },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { success: true, message: t('newsletterSuccess') },
        { status: 200 }
      );
    }

    // Handle Contact Form (Default)
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: t('contactRequired') },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: t('invalidEmail') },
        { status: 400 }
      );
    }

    const sent = await sendContactFormEmail({ name, email, phone, company, service, message });

    if (!sent) {
      return NextResponse.json(
        { error: t('contactError') },
        { status: 500 }
      );
    }

    // Send confirmation to user
    await sendContactConfirmationEmail(email, name, locale);

    return NextResponse.json(
      { success: true, message: t('contactSuccess') },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email API error:', error);
    return NextResponse.json(
      { error: t('serverError') },
      { status: 500 }
    );
  }
}

