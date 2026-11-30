import { WEDDING_CONFIG } from '../data/weddingConfig';

/**
 * Detects Apple / iOS devices so map directions can open natively in Apple Maps on iOS
 * and Google Maps on Android or desktop browsers.
 */
export function isAppleDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return isIOS;
}

export function getMapDirectionsUrl(query: string): string {
  const encoded = encodeURIComponent(query);
  if (isAppleDevice()) {
    return `https://maps.apple.com/?q=${encoded}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
}

/**
 * Generates and triggers download of a standard RFC 5545 .ics calendar event
 * compatible with iOS Apple Calendar, macOS Calendar, Google Calendar, and Outlook.
 */
export function downloadWeddingIcs(): void {
  const { couple, venues } = WEDDING_CONFIG;
  const church = venues.find((v) => v.id === 'church');
  const reception = venues.find((v) => v.id === 'reception');

  const summary = `${couple.partnerOne} & ${couple.partnerTwo}'s Wedding`;
  const location = church ? `${church.name}, ${church.address}, ${church.cityRegion}` : '';
  const description = [
    `Join us as we celebrate the wedding of ${couple.partnerOne} & ${couple.partnerTwo}.`,
    church ? `Church Ceremony (2:30 PM): ${church.name}, ${church.address}, ${church.cityRegion}` : '',
    reception ? `Reception (4:15 PM): ${reception.name}, ${reception.address}, ${reception.cityRegion}` : '',
  ]
    .filter(Boolean)
    .join('\\n');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:wedding-2026-12-29@invitation',
    'DTSTAMP:20261125T120000Z',
    'DTSTART:20261229T143000',
    'DTEND:20261229T230000',
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute(
    'download',
    `${couple.partnerOne}-and-${couple.partnerTwo}-Wedding-29-Dec-2026.ics`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getGoogleCalendarUrl(): string {
  const { couple, venues } = WEDDING_CONFIG;
  const church = venues.find((v) => v.id === 'church');
  const reception = venues.find((v) => v.id === 'reception');
  const title = encodeURIComponent(`${couple.partnerOne} & ${couple.partnerTwo}'s Wedding`);
  const location = encodeURIComponent(
    church ? `${church.name}, ${church.address}, ${church.cityRegion}` : ''
  );
  const details = encodeURIComponent(
    `Church Ceremony (2:30 PM): ${church?.name} - ${church?.address}\nReception (4:15 PM): ${reception?.name} - ${reception?.address}`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261229T143000/20261229T230000&details=${details}&location=${location}`;
}
