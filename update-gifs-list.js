// Script Node.js para gerar automaticamente a lista de GIFs
// Execute: node update-gifs-list.js

const fs = require('fs');
const path = require('path');

const gifsDir = path.join(__dirname, 'gifs');
const outputFile = path.join(__dirname, 'gifs-list.js');

// Verifica se a pasta gifs existe
if (!fs.existsSync(gifsDir)) {
    console.log('Criando pasta gifs/...');
    fs.mkdirSync(gifsDir, { recursive: true });
}

// Lista todos os arquivos na pasta gifs
const files = fs.readdirSync(gifsDir);

// Filtra apenas arquivos GIF (extensões .gif)
const gifFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ext === '.gif';
});

// Gera o conteúdo do arquivo gifs-list.js
const content = `// Lista de GIFs na pasta gifs/
// Este arquivo é gerado automaticamente pelo script update-gifs-list.js
// Última atualização: ${new Date().toLocaleString('pt-BR')}

const gifsList = [
${gifFiles.map(file => `    'gifs/${file}'`).join(',\n')}
];

// Exporta para uso no HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = gifsList;
}
`;

// Escreve o arquivo
fs.writeFileSync(outputFile, content, 'utf8');

console.log(`✅ Lista de GIFs atualizada!`);
console.log(`📁 ${gifFiles.length} GIF(s) encontrado(s):`);
gifFiles.forEach(file => console.log(`   - ${file}`));
console.log(`\n📝 Arquivo gifs-list.js atualizado com sucesso!`);

