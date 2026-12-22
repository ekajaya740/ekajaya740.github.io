const UTM_SOURCE = 'workofekajaya';

// Campaign links point at a destination the site does not own: the product a
// case study describes, or a profile in the footer. The tag lets the
// destination's own analytics attribute the visit to this site.
export function campaignUrl(href: string, medium: 'footer' | 'contact' | 'work', campaign: string): string {
  const url = new URL(href);
  url.searchParams.set('utm_source', UTM_SOURCE);
  url.searchParams.set('utm_medium', medium);
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}
