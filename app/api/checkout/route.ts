import Stripe from 'stripe';
import { payments } from '@/content/site';
import { readOrder, sessionParams } from '@/lib/checkout';

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const result = readOrder(await request.json().catch(() => null));
  if ('error' in result) return fail(result.error, 400);

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return fail('Online payments are not open yet. Check back soon.', 503);

  const live = !key.includes('_test_');
  if (live && result.order.kind === 'dues' && !payments.duesConfirmed) {
    return fail('Dues are not open yet. Check back soon.', 503);
  }

  const origin = process.env.SITE_URL?.replace(/\/$/, '') || new URL(request.url).origin;
  try {
    const session = await new Stripe(key).checkout.sessions.create(sessionParams(result.order, origin));
    return Response.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout failed', error);
    return fail('We could not reach the payment page. You have not been charged. Try again in a minute.', 502);
  }
}
