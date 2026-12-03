import { z } from 'zod';
import { requestMiddleware, validateRequestBody } from '@/lib/api-utils';
import { createErrorResponse, createSuccessResponse } from '@/lib/create-response';
import { operationFailure, operationsAccess, pageRange } from '@/lib/operations-access';
import { adjustmentKinds, calculateStudio } from '@/lib/settlement-studio';

const small = z.string().max(100).trim();
const amount = z.string().max(24).trim();
const date = z.union([z.literal(''), z.iso.date()]);
const id = z.uuid();
const formSchema = z.object({
  driver: small.min(1), company: small, start: date, end: date, share: amount,
  rows: z.array(z.object({ platform: small, net: amount, cash: amount })).max(50),
  adjustments: z.array(z.object({ kind: z.enum(adjustmentKinds), label: small, amount, relief: amount, share: amount })).max(100),
});
const command = z.object({
  reportId: id, requestId: id, expected: z.number().int().min(0).max(100000),
  command: z.enum(['save', 'approve', 'paid']), form: formSchema.optional(),
});
const invalid = () => createErrorResponse({ status: 400, errorMessage: 'Invalid settlement request' });

export const GET = requestMiddleware(async (request, context) => {
  try {
    const { companyId, client } = await operationsAccess(request, context, 'overview');
    const params = request.nextUrl.searchParams;
    const history = params.get('report');
    if (history) {
      if (!id.safeParse(history).success) return invalid();
      const versions = await client.from('driver_settlement_versions')
        .select('report_id,version,status,form,balance_cents,created_at')
        .eq('company_id', companyId).eq('report_id', history).order('version', { ascending: false }).limit(100);
      if (versions.error) throw versions.error;
      return createSuccessResponse(versions.data);
    }
    const filters = z.object({ query: small, start: date, end: date }).safeParse({
      query: params.get('q') ?? '', start: params.get('start') ?? '', end: params.get('end') ?? '',
    });
    if (!filters.success) return invalid();
    const { offset, limit } = pageRange(request);
    const result = await client.rpc('driver_settlement_list', {
      p_company: companyId, p_query: filters.data.query, p_start: filters.data.start, p_end: filters.data.end, p_offset: offset, p_limit: limit,
    }).select('report_id,version,status,form,balance_cents,created_at');
    if (result.error) throw result.error;
    return createSuccessResponse(result.data);
  } catch (error) { return operationFailure(error); }
});

export const POST = requestMiddleware(async (request, context) => {
  try {
    const parsed = command.safeParse(await validateRequestBody(request));
    if (!parsed.success) return invalid();
    const data = parsed.data;
    const access = await operationsAccess(request, context, data.command === 'save' ? 'overview' : 'billing');
    const totals = data.command === 'save' && data.form ? calculateStudio(data.form) : null;
    if (data.command === 'save' && (!totals || totals.invalid)) return invalid();
    const result = await access.client.rpc('driver_settlement_command', {
      p_company: access.companyId, p_actor: access.actor, p_admin: access.admin, p_report: data.reportId,
      p_request: data.requestId, p_expected: data.expected, p_command: data.command,
      p_form: totals ? data.form : null, p_balance: totals?.balance ?? null,
    });
    if (result.error) throw result.error;
    const { report_id, version, status, form, balance_cents, created_at } = result.data;
    return createSuccessResponse({ report_id, version, status, form, balance_cents, created_at });
  } catch (error) { return operationFailure(error); }
});
