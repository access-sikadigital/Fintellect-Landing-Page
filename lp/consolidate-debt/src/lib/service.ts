/**
 * Which landing page / service this site is. Sent as `service` (and as Meta's content_category when an
 * event has none) on every pixel, Conversions API, dataLayer, GA4 and Clarity event, so one shared pixel
 * and one GTM container can still be split per page: Meta custom conversions on `service`, GA4 custom
 * dimension `service`. Keep the slug stable: renaming it breaks existing custom conversions.
 */
export const SERVICE = "consolidate_debt";
export const SERVICE_LABEL = "Consolidate debt";
