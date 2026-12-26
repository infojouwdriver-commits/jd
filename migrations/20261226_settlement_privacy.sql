BEGIN;
CREATE TABLE IF NOT EXISTS :"schema".settlement_share_revocations (
 company_id bigint NOT NULL REFERENCES :"schema".companies(id) ON DELETE CASCADE,
 report_id uuid NOT NULL, version integer NOT NULL CHECK(version>0),
 revoked_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 actor bigint NOT NULL,
 PRIMARY KEY(company_id, report_id, version)
);
ALTER TABLE :"schema".settlement_share_revocations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS server_service_access ON :"schema".settlement_share_revocations;
CREATE POLICY server_service_access ON :"schema".settlement_share_revocations TO :"admin_role" USING(true) WITH CHECK(true);
REVOKE ALL ON :"schema".settlement_share_revocations FROM PUBLIC, :"user_role";
GRANT SELECT, INSERT ON :"schema".settlement_share_revocations TO :"admin_role";
COMMIT;
