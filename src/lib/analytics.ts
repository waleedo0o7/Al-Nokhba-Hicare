import type { Locale } from "./i18n";

export type AnalyticsEventName =
  | "appointment_whatsapp_click"
  | "inquiry_whatsapp_click"
  | "emergency_call_click";

export interface AnalyticsAdapter {
  track: (payload: { event: AnalyticsEventName; locale: Locale }) => void;
}

let registeredAdapter: AnalyticsAdapter | null = null;
let analyticsConsentGranted = false;

export function configureAnalyticsAdapter(
  adapter: AnalyticsAdapter | null,
  consentGranted: boolean,
): void {
  registeredAdapter = adapter;
  analyticsConsentGranted = consentGranted;
}

export function isAnalyticsConsentGranted(): boolean {
  return analyticsConsentGranted;
}

/**
 * Consent-gated no-op-by-default intent tracker per D-009.
 * Never receives or forwards PII, medical symptoms, raw queries, or full WhatsApp URLs.
 */
export function trackInteractionIntent(
  event: AnalyticsEventName,
  locale: Locale,
): void {
  if (!analyticsConsentGranted || !registeredAdapter) {
    return;
  }

  registeredAdapter.track({ event, locale });
}
