import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const { PGlite } = await import(process.env.PGLITE_MODULE_PATH || '@electric-sql/pglite');
const migration = name => readFileSync(new URL('../migrations/' + name, import.meta.url), 'utf8')
  .replaceAll(':"schema"', 'public').replaceAll(':"admin_role"', 'service').replaceAll(':"user_role"', 'browser');

test('private driver reports enforce company access, version conflicts and explicit payment', async () => {
  const db = new PGlite();
  try {
    await db.exec(`
      CREATE ROLE browser;
      CREATE ROLE service;
      CREATE TABLE users(id bigint PRIMARY KEY,is_active boolean);
      CREATE TABLE companies(id bigint PRIMARY KEY,archived_at timestamptz);
      CREATE TABLE company_users(company_id bigint,user_id bigint,role text,is_active boolean);
      INSERT INTO companies VALUES(1,NULL),(2,NULL),(3,now());
      INSERT INTO users VALUES(1,true),(2,true),(3,true),(4,false);
      INSERT INTO company_users VALUES(1,1,'fleet_manager',true),(1,2,'accountant',true),(2,3,'owner',true),(1,4,'owner',true);
    `);
    await db.exec(migration('20261013_mail_delivery.sql'));
    const schema = migration('20261203_driver_settlement_studio.sql');
    await db.exec(schema);
    await db.exec(schema);
    assert.deepEqual((await db.query(`SELECT has_table_privilege('browser','driver_settlement_versions','SELECT') AS read,
      has_function_privilege('browser','driver_settlement_command(bigint,bigint,boolean,uuid,uuid,integer,text,jsonb,bigint)','EXECUTE') AS write`)).rows[0], { read: false, write: false });
    const report = randomUUID();
    const form = JSON.stringify({ driver: 'QA Driver', start: '2026-10-25', end: '2026-11-25' });
    const operate = async (actor, operation, expected, request = randomUUID(), company = 1) => (
      await db.query('SELECT driver_settlement_command($1,$2,false,$3,$4,$5,$6,$7::jsonb,$8) AS row',
        [company, actor, report, request, expected, operation, operation === 'save' ? form : null, operation === 'save' ? 114157 : null])
    ).rows[0].row;
    const request = randomUUID();
    assert.equal((await operate(1, 'save', 0, request)).version, 1);
    assert.equal((await operate(1, 'save', 0, request)).version, 1);
    await assert.rejects(operate(1, 'save', 0), /version changed/i);
    await assert.rejects(operate(3, 'save', 1), /access denied/i);
    await assert.rejects(operate(4, 'save', 1), /access denied/i);
    await assert.rejects(operate(1, 'approve', 1), /access denied/i);
    await assert.rejects(operate(2, 'paid', 1), /does not match/i);
    assert.equal((await operate(2, 'approve', 1)).status, 'approved');
    const paid = await operate(2, 'paid', 2);
    assert.equal(paid.status, 'paid');
    assert.equal(paid.balance_cents, 114157);
    assert.deepEqual(paid.form, JSON.parse(form));
    await assert.rejects(operate(2, 'save', 3), /does not match/i);
    const list = (company, query, start, end) => db.query(
      'SELECT version,status FROM driver_settlement_list($1,$2,$3,$4,0,20)', [company, query, start, end],
    );
    assert.deepEqual((await list(1, 'qa driver', '2026-11-01', '2026-11-30')).rows, [{ version: 3, status: 'paid' }]);
    assert.deepEqual((await list(1, 'qa driver', '2026-12-01', '')).rows, []);
    assert.deepEqual((await list(2, '', '', '')).rows, []);
    const outgoing = await db.query("SELECT security_reserve_mail($1,$2,'driver_settlement') AS delivery",
      ['jd-' + 'a'.repeat(64), 'jd-' + 'b'.repeat(64)]);
    assert.equal(outgoing.rows[0].delivery.reserved, true);
  } finally { await db.close(); }
});
