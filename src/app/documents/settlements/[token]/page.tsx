import { notFound } from 'next/navigation';
import { generateAdminUserToken } from '@/lib/auth';
import { createPostgrestClient } from '@/lib/postgrest';
import { readSettlementShare } from '@/lib/settlement-share-token';
import { SharedSettlement } from '@/components/company/SharedSettlement';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'JOUW DRIVER — Smart Settlement Studio', robots: { index: false, follow: false } };

export default async function SettlementLink({ params }: { params: Promise<{ token: string }> }) {
  const grant = readSettlementShare((await params).token, process.env.DATA_ENCRYPTION_KEY ?? '');
  if (!grant) notFound();
  const client = createPostgrestClient(await generateAdminUserToken());
  const company = await client.from('companies').select('id').eq('id', grant.company).is('archived_at', null).maybeSingle();
  if (company.error || !company.data) notFound();
  const revoked = await client.from('settlement_share_revocations').select('version')
    .eq('company_id', grant.company).eq('report_id', grant.report).eq('version', grant.version).maybeSingle();
  if (revoked.error || revoked.data) notFound();
  const result = await client.from('driver_settlement_versions').select('status,form,created_at')
    .eq('company_id', grant.company).eq('report_id', grant.report).eq('version', grant.version).in('status', ['approved', 'paid']).maybeSingle();
  if (result.error || !result.data) notFound();
  return <SharedSettlement locale={grant.locale} form={result.data.form}
    date={result.data.created_at} reference={grant.report.toUpperCase() + '-V' + grant.version} />;
}
