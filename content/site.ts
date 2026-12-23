// Everything an officer needs to change, apart from events (see events.ts).
export const site = {
  name: 'UVA College Republicans',
  description: 'The College Republicans at the University of Virginia. Meetings, speakers, campaigns and dues.',

  // Headline of the tear-off flyer on the home page.
  meeting: 'Every Tuesday at 7 PM',

  // Set to null to hide.
  email: 'uvacollegereps@gmail.com' as string | null,
  instagram: 'https://www.instagram.com/crsatuva/' as string | null,
};

// Stripe Payment Links. If you change the dues price in Stripe, change it here too.
export const payments = {
  dues: { price: '$25', link: 'https://buy.stripe.com/fZu28t8Zm0IQaQ31VU2Ry00' },
  donate: { link: 'https://donate.stripe.com/5kQ00la3q77e7DR2ZY2Ry01' },
};
