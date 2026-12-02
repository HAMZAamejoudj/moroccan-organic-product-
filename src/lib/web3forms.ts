const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '3d140878-2ca6-4473-8cae-9496c5480513';

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  interest?: string;
  quantity?: string;
  message?: string;
  source?: string;
}

export interface Web3FormsResult {
  ok: boolean;
  message: string;
}

/**
 * Submits a contact or quote inquiry directly to Web3Forms so emails
 * are delivered to contact@moroccanorganicproducts.com without requiring
 * server-side SMTP/API credentials.
 */
export async function submitToWeb3Forms(
  payload: ContactSubmissionPayload,
): Promise<Web3FormsResult> {
  const interestPart = payload.interest ? ` - ${payload.interest}` : '';
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: 'Moroccan Organic Products',
      subject: `Quote request${interestPart} - ${payload.name}`,
      replyto: payload.email,
      name: payload.name,
      email: payload.email,
      ...(payload.phone ? { phone: payload.phone } : {}),
      ...(payload.company ? { company: payload.company } : {}),
      ...(payload.country ? { country: payload.country } : {}),
      ...(payload.interest ? { interest: payload.interest } : {}),
      ...(payload.quantity ? { quantity: payload.quantity } : {}),
      ...(payload.source ? { source: payload.source } : {}),
      message: payload.message || '-',
    }),
  });

  const result = await response.json();
  return {
    ok: Boolean(response.ok && result?.success),
    message: typeof result?.message === 'string' ? result.message : '',
  };
}
