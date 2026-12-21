// Lead form delivery. The contact form posts to Web3Forms, which emails each
// request to the inbox its access key was created for. That inbox must be
// duse04@gmail.com (Bob, 2026-12-21). Web3Forms access keys are public by
// design: they only allow sending to that one inbox, never reading anything.
import { SITE } from './site';

export async function sendLead(fields) {
  if (!SITE.leadFormKey) throw new Error('The lead form is not connected yet.');
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: SITE.leadFormKey,
      from_name: `${SITE.name} website`,
      page: typeof window === 'undefined' ? '' : window.location.href,
      ...fields,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.message || `Web3Forms ${res.status}`);
  return data;
}
