import { z } from 'zod';
import { requestMiddleware, validateRequestBody } from '@/lib/api-utils';
import { createErrorResponse, createSuccessResponse } from '@/lib/create-response';
import { driverReportDesign } from '@/lib/email/receipt';
import { sendTransactionalMail } from '@/lib/mail-service';
import { operationFailure, operationsAccess } from '@/lib/operations-access';
import { consumeRateLimit } from '@/lib/rate-limit';
import { signSettlementShare } from '@/lib/settlement-share-token';

const input = z.object({
  reportId: z.uuid(), version: z.number().int().positive().max(100000),
  locale: z.enum(['ar', 'fr', 'nl']),
  email: z.email().max(254).optional(),
  confirmedEmail: z.email().max(254).optional(),
  revoke: z.literal(true).optional(),
}).strict().refine(v => v.email === v.confirmedEmail && !(v.email && v.revoke));

export const POST = requestMiddleware(async (request, context) => {
  try {
    const parsed = input.safeParse(await validateRequestBody(request));
    if (!parsed.success) return createErrorResponse({ status: 400, errorMessage: 'Invalid share request' });
    const data = parsed.data;
    const { companyId, actor, client } = await operationsAccess(request, context, 'billing');
    const limited = await consumeRateLimit('settlement-share:' + actor, 10);
    if (limited) return limited;
    const company = await client.from('companies').select('is_test').eq('id', companyId).is('archived_at', null).maybeSingle();
    if (company.error) throw company.error;
    if (!company.data || (company.data.is_test && data.email)) return createErrorResponse({ status: 403, errorMessage: 'Sharing unavailable' });
    const result = await client.from('driver_settlement_versions').select('form')
      .eq('company_id', companyId).eq('report_id', data.reportId).eq('version', data.version).in('status', ['approved', 'paid']).maybeSingle();
    if (result.error) throw result.error;
    if (!result.data) return createErrorResponse({ status: 404, errorMessage: 'Settlement unavailable' });
    const key = { company_id: companyId, report_id: data.reportId, version: data.version };
    if (data.revoke) {
      const revoked = await client.from('settlement_share_revocations').insert({ ...key, actor });
      if (revoked.error && revoked.error.code !== '23505') throw revoked.error;
      return createSuccessResponse({ revoked: true });
    }
    const blocked = await client.from('settlement_share_revocations').select('version').match(key).maybeSingle();
    if (blocked.error) throw blocked.error;
    if (blocked.data) return createErrorResponse({ status: 409, errorMessage: 'Sharing revoked for this version' });
    const url = 'https://app.jouww.com/documents/settlements/' + signSettlementShare(
      [companyId, data.reportId, data.version, data.locale], process.env.DATA_ENCRYPTION_KEY ?? '',
    );
    if (!data.email) return createSuccessResponse({ url });
    const { driver, start, end } = result.data.form;
    const day = new Date().toISOString().slice(0, 10);
    const mail = await sendTransactionalMail({
      to: data.email, design: driverReportDesign(data.locale, driver, [start, end].filter(Boolean).join(' – '), { url }),
      purpose: 'driver_settlement',
      event: ['driver-settlement', companyId, data.reportId, data.version, data.locale, day, data.email.toLowerCase()].join(':'),
    });
    return createSuccessResponse({ accepted: mail.accepted, status: mail.status });
  } catch (error) { return operationFailure(error); }
});
