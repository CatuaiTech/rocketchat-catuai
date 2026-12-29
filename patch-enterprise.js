const fs = require('fs');
const path = '/app/bundle/programs/server/npm/node_modules/@rocket.chat/license/src/modules.ts';
let src = fs.readFileSync(path, 'utf8');

// hasModule -> sempre retorna true
src = src.replace(
  'return this.modules.has(module);',
  'return true; // Catuai: always true'
);

// replaceModules -> remove o segundo loop que tira modulos
// O segundo loop comeca com "for (const moduleName of this.modules)"
// e termina antes do "return anyChange"
const lines = src.split('\n');
let result = [];
let skipBlock = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Detecta inicio do segundo loop (que remove modulos)
  if (line.includes('for (const moduleName of this.modules)')) {
    skipBlock = true;
    continue;
  }
  
  // Se estamos pulando o bloco, verifica se acabou (fecha chave + return)
  if (skipBlock) {
    if (line.trim() === '}') {
      skipBlock = false;
    }
    continue;
  }
  
  result.push(line);
}

src = result.join('\n');
fs.writeFileSync(path, src);
console.log('License modules patched successfully!');