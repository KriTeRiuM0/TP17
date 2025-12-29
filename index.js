/**
 * Script de comparaison des formats de sérialisation.
 * Analyse les performances de JSON, XML et Protocol Buffers.
 * 
 * @author Projet Architecture Distribuée
 */
const protobuf = require('protobufjs');
const convertisseur = require('xml-js');
const fs = require('fs');
const path = require('path');

// Configuration
const DOSSIER_SORTIE = './output';
const FICHIERS = {
  json: 'donnees.json',
  xml: 'donnees.xml',
  protobuf: 'donnees.bin'
};

// Données de test - Liste d'employés
const listeEmployes = [
  { identifiant: 101, nomComplet: "Fatima Zahra", salaireMensuel: 12500 },
  { identifiant: 102, nomComplet: "Mohammed Amine", salaireMensuel: 18000 },
  { identifiant: 103, nomComplet: "Khadija Bennani", salaireMensuel: 21500 },
  { identifiant: 104, nomComplet: "Youssef Alaoui", salaireMensuel: 15750 }
];

// Fonction utilitaire pour mesurer le temps
const mesurerTemps = (libelle, operation) => {
  const debut = process.hrtime.bigint();
  const resultat = operation();
  const fin = process.hrtime.bigint();
  const dureeMs = Number(fin - debut) / 1e6;
  console.log(`  ⏱️  ${libelle}: ${dureeMs.toFixed(3)} ms`);
  return resultat;
};

// Créer le dossier de sortie
if (!fs.existsSync(DOSSIER_SORTIE)) {
  fs.mkdirSync(DOSSIER_SORTIE, { recursive: true });
}

console.log('\n╔════════════════════════════════════════╗');
console.log('║   BENCHMARK SÉRIALISATION              ║');
console.log('╚════════════════════════════════════════╝\n');

const objetDonnees = { employes: listeEmployes };

// ============ SÉRIALISATION JSON ============
console.log('📄 FORMAT JSON');
const donneesJson = mesurerTemps('Encodage', () =>
  JSON.stringify(objetDonnees, null, 2)
);
mesurerTemps('Décodage', () => JSON.parse(donneesJson));
const cheminJson = path.join(DOSSIER_SORTIE, FICHIERS.json);
fs.writeFileSync(cheminJson, donneesJson);

// ============ SÉRIALISATION XML ============
console.log('\n📋 FORMAT XML');
const optionsXml = {
  compact: true,
  spaces: 2,
  ignoreComment: true,
  ignoreDeclaration: true
};

const donneesXml = mesurerTemps('Encodage', () => {
  const contenu = convertisseur.json2xml(objetDonnees, optionsXml);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<racine>\n${contenu}\n</racine>`;
});
mesurerTemps('Décodage', () =>
  convertisseur.xml2js(donneesXml, { compact: true })
);
const cheminXml = path.join(DOSSIER_SORTIE, FICHIERS.xml);
fs.writeFileSync(cheminXml, donneesXml);

// ============ SÉRIALISATION PROTOBUF ============
console.log('\n⚡ FORMAT PROTOCOL BUFFERS');
const racineProto = protobuf.loadSync('employee.proto');
const TypeListeEmployes = racineProto.lookupType('Employees');

const donneesProtobuf = mesurerTemps('Encodage', () => {
  const message = TypeListeEmployes.create({
    employee: listeEmployes.map(e => ({
      id: e.identifiant,
      name: e.nomComplet,
      salary: e.salaireMensuel
    }))
  });
  return TypeListeEmployes.encode(message).finish();
});

mesurerTemps('Décodage', () =>
  TypeListeEmployes.decode(donneesProtobuf)
);
const cheminProto = path.join(DOSSIER_SORTIE, FICHIERS.protobuf);
fs.writeFileSync(cheminProto, donneesProtobuf);

// ============ COMPARAISON DES TAILLES ============
console.log('\n╔════════════════════════════════════════╗');
console.log('║   TAILLES DES FICHIERS                 ║');
console.log('╠════════════════════════════════════════╣');

const tailles = {
  json: fs.statSync(cheminJson).size,
  xml: fs.statSync(cheminXml).size,
  protobuf: fs.statSync(cheminProto).size
};

const tailleMax = Math.max(...Object.values(tailles));

Object.entries(tailles).forEach(([format, taille]) => {
  const pourcentage = ((taille / tailleMax) * 100).toFixed(0);
  const barre = '█'.repeat(Math.round(pourcentage / 5));
  console.log(`║  ${format.toUpperCase().padEnd(8)} ${String(taille).padStart(4)} octets  ${barre.padEnd(20)} ║`);
});

console.log('╚════════════════════════════════════════╝');

// Calcul de l'économie avec Protobuf
const economieVsJson = ((1 - tailles.protobuf / tailles.json) * 100).toFixed(1);
const economieVsXml = ((1 - tailles.protobuf / tailles.xml) * 100).toFixed(1);

console.log(`\n✅ Protobuf économise ${economieVsJson}% vs JSON et ${economieVsXml}% vs XML\n`);