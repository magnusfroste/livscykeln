#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar appen SÄGER (ihopsatta inkluderade)
till stemmer.json. Kör: python3 generate.py"""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
JS = """
const fs = require('fs');
require('./public/data.js');
const D = globalThis.LVC;
const ut = Object.values(D.FRASER);
for (const nv of D.NIVAER) {
  for (const u of nv.uppdrag) {
    ut.push(u.fraga);
    ut.push(D.FRASER.klarniva + ' ' + u.paverkan);
    for (const id of u.kedja) {
      ut.push(D.STEG[id].text);
    }
  }
}
console.log(JSON.stringify([...new Set(ut)], null, 1));
"""
out = subprocess.run(["node", "-e", JS], cwd=HERE, capture_output=True, text=True)
assert out.returncode == 0, out.stderr
lista = json.loads(out.stdout)
with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
    json.dump(lista, f, ensure_ascii=False, indent=1)
print(len(lista), "meningar")
