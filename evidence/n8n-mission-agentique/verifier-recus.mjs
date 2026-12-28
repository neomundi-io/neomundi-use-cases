// Verifier les recus d un run DEJA execute, sans en creer de nouveau.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
const API = 'https://api.neomundi.io';
const cle = process.env.NEOMUNDI_VERIFICATION_KEY;
const racine = process.argv[2];
const entetes = { 'X-API-Key': cle };
const sorties = [];
for (const passe of (await readdir(racine, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const m = JSON.parse(await readFile(join(racine, passe.name, 'manifest.json'), 'utf8'));
  for (const id of m.manifest.receipts) {
    const relecture = await fetch(`${API}/v1/govern/${id}`, { headers: entetes });
    const emission = await fetch(`${API}/v1/rgc/contracts/${id}`, { method: 'POST', headers: { ...entetes, 'Content-Length': '0' } });
    const verif = await fetch(`${API}/v1/rgc/verify/${id}`, { headers: entetes });
    const corps = await verif.json().catch(() => null);
    const ligne = { passe: passe.name, requestId: id, relue: relecture.ok, contratEmis: emission.ok,
      valid: corps?.valid ?? null, payloadHashMatch: corps?.payload_hash_match ?? null,
      keyId: corps?.key_id ?? null, measurementVersionAtEmission: corps?.measurement_version_at_emission ?? null,
      canonicalization: corps?.canonicalization ?? null, hashAlgorithm: corps?.hash_algorithm ?? null };
    sorties.push(ligne);
    console.log(`${passe.name} ${id.slice(0,8)} relue=${ligne.relue} contrat=${ligne.contratEmis} valid=${ligne.valid} hashMatch=${ligne.payloadHashMatch} ${ligne.measurementVersionAtEmission ?? ''}`);
  }
}
await writeFile(join(racine, 'receipts-verified.json'), JSON.stringify(sorties, null, 2));
const ok = sorties.filter((x) => x.valid === true).length;
console.log(`\nverifies independamment : ${ok}/${sorties.length}`);
