// Re-verifier les recus d un run DEJA execute, en CADENCANT les appels.
// 🔴 Aucune observation nouvelle n est creee : on relit, on emet le contrat
// d une observation deja prise, et on le verifie. La premiere tentative a
// rendu 11/20 par limitation de debit -- c est consigne, pas efface.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const API = 'https://api.neomundi.io';
const cle = process.env.NEOMUNDI_VERIFICATION_KEY;
const racine = process.argv[2];
const PAUSE = Number(process.argv[3] ?? 1500);
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const h = { 'X-API-Key': cle };
const avant = JSON.parse(await readFile(join(racine, 'receipts-verified.json'), 'utf8'));
const apres = [];
for (const r of avant) {
  const id = r.requestId;
  const relecture = await fetch(`${API}/v1/govern/${id}`, { headers: h });
  await dormir(PAUSE);
  const emission = await fetch(`${API}/v1/rgc/contracts/${id}`, { method: 'POST', headers: { ...h, 'Content-Length': '0' } });
  await dormir(PAUSE);
  const verif = await fetch(`${API}/v1/rgc/verify/${id}`, { headers: h });
  const corps = await verif.json().catch(() => null);
  const ligne = { execution: r.execution, requestId: id, relue: relecture.ok, contratEmis: emission.ok,
    valid: corps?.valid ?? null, payloadHashMatch: corps?.payload_hash_match ?? null,
    keyId: corps?.key_id ?? null, hashAlgorithm: corps?.hash_algorithm ?? null,
    canonicalization: corps?.canonicalization ?? null,
    measurementVersionAtEmission: corps?.measurement_version_at_emission ?? null,
    statutsHttp: { govern: relecture.status, contracts: emission.status, verify: verif.status } };
  apres.push(ligne);
  console.log(`${r.execution.padEnd(16)} ${id.slice(0,8)} relue=${ligne.relue} contrat=${ligne.contratEmis} valid=${ligne.valid} hash=${ligne.payloadHashMatch}`);
  await dormir(PAUSE);
}
await writeFile(join(racine, 'receipts-verified-cadence.json'), JSON.stringify(apres, null, 2));
const ok = apres.filter((x) => x.valid === true).length;
console.log(`\nverifies independamment : ${ok}/${apres.length}  (premiere tentative : ${avant.filter(x=>x.valid===true).length}/${avant.length}, limitee en debit)`);
