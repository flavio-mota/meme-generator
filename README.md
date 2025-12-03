# Gerador de Memes - GIF Aleatório

Uma página HTML simples que exibe um GIF diferente a cada novo acesso, selecionando aleatoriamente da pasta `gifs/`. Perfeita para hospedar no GitHub Pages.

## 🚀 Como usar

1. Adicione seus GIFs na pasta `gifs/`
2. Execute o script para atualizar a lista:
   ```bash
   node update-gifs-list.js
   ```
3. Faça commit e push dos arquivos para o GitHub
4. Vá em Settings > Pages no seu repositório
5. Selecione a branch `main` como fonte
6. A página estará disponível em `https://seu-usuario.github.io/meme-generator/`

## 📁 Estrutura do Projeto

```
meme-generator/
├── gifs/              # Coloque seus arquivos GIF aqui
│   ├── meme1.gif
│   ├── meme2.gif
│   └── ...
├── index.html         # Página principal
├── gifs-list.js       # Lista de GIFs (gerado automaticamente)
├── update-gifs-list.js # Script para atualizar a lista
└── README.md
```

## 📝 Como adicionar GIFs

1. **Adicione os arquivos GIF na pasta `gifs/`**
   - Coloque seus arquivos `.gif` diretamente na pasta `gifs/`

2. **Atualize a lista de GIFs:**
   ```bash
   node update-gifs-list.js
   ```
   
   Ou se preferir usar npm:
   ```bash
   npm run update-gifs
   ```

3. **Faça commit das mudanças:**
   ```bash
   git add gifs/ gifs-list.js
   git commit -m "Adicionar novos GIFs"
   git push
   ```

## 🎨 Funcionalidades

- ✅ Seleciona GIFs aleatoriamente da pasta `gifs/`
- ✅ Exibe um GIF diferente a cada novo acesso
- ✅ Botão para carregar um novo GIF manualmente
- ✅ Design responsivo e moderno
- ✅ Funciona perfeitamente no GitHub Pages
- ✅ Script automático para atualizar a lista de GIFs

## 🔧 Requisitos

- Node.js (apenas para gerar a lista de GIFs automaticamente)
- Ou edite manualmente o arquivo `gifs-list.js` se preferir

## 📄 Licença

Este projeto é de código aberto e está disponível para uso livre.

