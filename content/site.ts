// Everything an officer needs to change, apart from events (see events.ts).
export const site = {
  name: 'UVA College Republicans',
  description: 'The College Republicans at the University of Virginia. Meetings, speakers, campaigns and dues.',

  // Leave as null to hide. Example: 'board@example.org'
  email: null as string | null,
  // Full link. Example: 'https://www.instagram.com/yourhandle'
  instagram: null as string | null,
};

export const payments = {
  // PLACEHOLDER AMOUNTS. Set the real ones, then change duesConfirmed to true.
  // While it is false, the site labels them as examples and refuses to charge
  // dues with a live Stripe key.
  duesConfirmed: false,
  dues: [
    { id: 'semester', name: 'Semester', note: 'Good through the end of this semester', cents: 1500 },
    { id: 'year', name: 'Full year', note: 'Fall and spring', cents: 2500 },
  ],

  donationPresets: [25, 50, 100, 250], // dollars
  donationMin: 5, // dollars
  donationMax: 2500, // dollars, a guard against typos
};
