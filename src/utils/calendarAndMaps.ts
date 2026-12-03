import { WEDDING_CONFIG } from '../data/weddingConfig';

/**
 * Returns the venue's exact Google Maps link when provided, ensuring exact pin
 * accuracy on both iOS and Android devices, with a query fallback.
 */
export function getMapDirectionsUrl(query: string, directUrl?: string): string {
  if (directUrl) {
    return directUrl;
  }
  const encoded = encodeURIComponent(query);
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
    church ? `Church Ceremony (3:00 PM): ${church.name} — ${church.mapUrl}` : '',
    reception ? `Reception (6:30 PM): ${reception.name} — ${reception.mapUrl}` : '',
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
    'UID:ashik-teresa-wedding-2026-12-29@invitation',
    'DTSTAMP:20261203T120000Z',
    'DTSTART:20261229T150000',
    'DTEND:20261229T223000',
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
    `Church Ceremony (3:00 PM): ${church?.name} (${church?.mapUrl})\nReception (6:30 PM): ${reception?.name} (${reception?.mapUrl})`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261229T150000/20261229T223000&details=${details}&location=${location}`;
}
