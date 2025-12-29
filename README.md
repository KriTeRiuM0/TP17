# TP17 - Benchmark: JSON vs XML vs Protobuf

```
╔═══════════════════════════════════════════════════════════════════╗
║                    🏎️ COURSE DE SÉRIALISATION                    ║
╠═══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║   📄 JSON ════════════════════════════► 🏁                       ║
║   📋 XML  ══════════════════════════════════════► 🏁             ║
║   ⚡ PROTOBUF ═══════► 🏁                                         ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
```

## 🎯 Objectif

Comparer les **3 formats de sérialisation** majeurs:
- ⏱️ Temps d'encodage/décodage
- 📦 Taille des données

## 🔬 Protocole de Test

```javascript
// 3 employés sont sérialisés dans chaque format
const employees = [
  { id: 1, name: "Soufiane", salary: 9000 },
  { id: 2, name: "Kamal", salary: 22000 },
  { id: 3, name: "Amal", salary: 23000 }
];
```

## 📊 Résultats Attendus

| Métrique | JSON | XML | Protobuf |
|----------|------|-----|----------|
| **Taille** | ~180 octets | ~350 octets | ~60 octets |
| **Encodage** | Rapide | Lent | Très rapide |
| **Décodage** | Rapide | Lent | Très rapide |
| **Lisibilité** | ✅ Humain | ✅ Humain | ❌ Binaire |
| **Schéma** | Optionnel | XSD | .proto |

## 🏗️ Structure

```
TP17/
├── index.js              # Script de benchmark
├── employee.proto        # Schéma Protobuf
├── data.json             # Output JSON
├── data.xml              # Output XML
├── data.proto            # Output binaire
└── package.json
```

## 🚀 Exécution

```bash
# Installer les dépendances
npm install

# Lancer le benchmark
node index.js
```

## 📈 Output Exemple

```
JSON encode: 0.5ms
JSON decode: 0.3ms
XML encode: 1.2ms
XML decode: 0.9ms
Protobuf encode: 0.1ms
Protobuf decode: 0.1ms

Taille de 'data.json' : 182 octets
Taille de 'data.xml'  : 347 octets
Taille de 'data.proto': 58 octets
```

## 🏆 Verdict

| Critère | Gagnant |
|---------|---------|
| **Performance** | ⚡ Protobuf |
| **Taille** | ⚡ Protobuf |
| **Flexibilité** | 📄 JSON |
| **Interopérabilité** | 📋 XML |
| **Debug facile** | 📄 JSON |

---
*TP17 - Choisissez le bon format pour le bon cas d'usage*