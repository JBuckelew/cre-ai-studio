import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { Resend } from 'npm:resend@4.0.0';

// Emails Topher and Jonathan when someone applies for a free workshop seat.
// Same pattern as notifyTrainingInquiry. Vendors are flagged in the subject line.
const resend = new Resend(Deno.env.get('RESEND_API_KEY'));

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

Deno.serve(async (req) => {
  try {
    createClientFromRequest(req);
    const { application: a } = await req.json();
    if (!a || !a.email) return Response.json({ error: 'missing application' }, { status: 400 });

    const rows: [string, unknown][] = [
      ['Workshop', a.workshop],
      ['Name', a.name],
      ['Email', a.email],
      ['Company', a.company],
      ['Role', a.role],
      ['Firm type', a.firm_type],
      ['Team size', a.team_size],
      ['AI tool', a.platform],
    ];
    const cell = 'padding:8px 12px;border:1px solid #e5e7eb;';
    const html = `
      <h2 style="font-family:sans-serif;">New workshop application</h2>
      <table style="border-collapse:collapse;width:100%;font-family:sans-serif;max-width:600px;">
        ${rows
          .map(([k, v]) => `<tr><td style="${cell}font-weight:bold;background:#f3f4f6;">${k}</td><td style="${cell}">${esc(v) || 'N/A'}</td></tr>`)
          .join('')}
      </table>
      <p style="margin-top:16px;color:#6b7280;font-size:13px;font-family:sans-serif;">Approve or decline in the WorkshopApplication table in the Base44 dashboard.</p>
    `;

    const vendor = /sell|vendor/i.test(String(a.firm_type || '') + ' ' + String(a.role || ''));
    const subject = `${vendor ? '[VENDOR] ' : ''}Workshop application: ${a.name}${a.company ? ' (' + a.company + ')' : ''}`;

    const { data, error } = await resend.emails.send({
      from: 'CRE AI Studio <no-reply@updates.creaistudio.com>',
      to: ['topher@creaistudio.com', 'jonathan@creaistudio.com'],
      subject,
      html,
    });
    if (error) {
      console.error('Resend error:', error);
      return Response.json({ success: false, error }, { status: 500 });
    }
    return Response.json({ success: true, data });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
});
