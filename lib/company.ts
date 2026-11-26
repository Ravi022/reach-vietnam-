export const company = {
  name: 'Reach Vietnam Company Limited',
  email: 'info@reachvietnamworld.com',
  phones: [
    { display: '+84 392 032 902', dial: '+84392032902' },
    { display: '+84 97273 0868', dial: '+84972730868' },
    { display: '+84 387 830 571', dial: '+84387830571' },
  ],
  phoneDisplay: '+84 392 032 902',
  phoneDial: '+84392032902',
  whatsapp: 'https://wa.me/84972730868',
  address: 'Spring Suites Building, 98 Xuan Dieu, Tay Ho Ward, Hanoi, Vietnam',
  officeLabel: 'Spring Suites Building, 98 Xuan Dieu, Tay Ho Ward, Hanoi, Vietnam',
} as const;

export function mailtoHref(subject: string, body: string) {
  return 'mailto:' + company.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
