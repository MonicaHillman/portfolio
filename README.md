# Portfolio - Especialista em Comunidades de Tecnologia

Um portfolio pessoal inspirado em temas Tumblr, desenvolvido para ser hospedado em object storage (Magalu Cloud).

## 🎨 Características

- Design inspirado em temas Tumblr com cores pastéis e layout limpo
- Totalmente responsivo (mobile-first)
- Animações suaves e interações elegantes
- Estático (HTML/CSS/JS puro) - perfeito para object storage
- Fácil de personalizar

## 📁 Estrutura do Projeto

```
portfolio/
├── index.html      # Página principal
├── styles.css      # Estilos e tema
├── script.js       # Lógica e dados do portfolio
└── README.md       # Este arquivo
```

## 🚀 Personalização

### 1. Editar Informações Pessoais

Abra o arquivo `script.js` e edite o objeto `portfolioData`:

```javascript
const portfolioData = {
    name: "Seu Nome",
    profession: "Especialista em Comunidades de Tecnologia",
    
    podcasts: [
        {
            title: "Nome do Podcast",
            description: "Descrição...",
            link: "https://...",
            icon: "🎙️"
        }
    ],
    
    courses: [
        // Adicione seus cursos aqui
    ],
    
    articles: [
        // Adicione seus artigos aqui
    ],
    
    socialMedia: [
        {
            name: "Twitter",
            link: "https://twitter.com/seuuser",
            icon: "🐦"
        }
        // Adicione suas redes sociais
    ]
};
```

### 2. Personalizar Cores

Edite as variáveis CSS no arquivo `styles.css`:

```css
:root {
    --bg-primary: #faf9f6;
    --accent-pink: #ffb3d9;
    --accent-blue: #b3d9ff;
    /* ... outras cores ... */
}
```

## 📤 Deploy no Magalu Cloud Object Storage

### Pré-requisitos

1. Conta no Magalu Cloud
2. Bucket de object storage criado
3. Acesso configurado (chaves de API ou console web)

### Passos para Deploy

#### Opção 1: Via Console Web

1. Acesse o console do Magalu Cloud
2. Navegue até Object Storage
3. Selecione seu bucket
4. Faça upload dos arquivos:
   - `index.html`
   - `styles.css`
   - `script.js`
5. Configure o `index.html` como página padrão (index document)
6. Configure permissões públicas para leitura (se necessário)
7. Configure o endpoint público do bucket

#### Opção 2: Via CLI/SDK

Se você tiver a CLI do Magalu Cloud configurada:

```bash
# Exemplo (ajuste conforme a CLI do Magalu Cloud)
magalu-cloud storage upload index.html s3://seu-bucket/
magalu-cloud storage upload styles.css s3://seu-bucket/
magalu-cloud storage upload script.js s3://seu-bucket/
```

#### Opção 3: Via Script de Deploy

Crie um script simples para automatizar o upload:

```bash
#!/bin/bash
# deploy.sh

BUCKET_NAME="seu-bucket-name"
ENDPOINT="https://seu-endpoint.magalu.cloud"

# Upload files
# Ajuste conforme a ferramenta disponível
aws s3 cp index.html s3://$BUCKET_NAME/ --endpoint-url=$ENDPOINT
aws s3 cp styles.css s3://$BUCKET_NAME/ --endpoint-url=$ENDPOINT
aws s3 cp script.js s3://$BUCKET_NAME/ --endpoint-url=$ENDPOINT
```

### Configurações Importantes

1. **Index Document**: Configure `index.html` como documento padrão
2. **Permissões**: Configure permissões públicas para leitura dos arquivos
3. **CORS** (se necessário): Configure CORS se for fazer requisições de outros domínios
4. **HTTPS**: Certifique-se de que o bucket está configurado para HTTPS

### Teste Local

Antes de fazer o deploy, teste localmente:

```bash
# Python 3
python -m http.server 8000

# Node.js (com http-server)
npx http-server

# Acesse http://localhost:8000
```

## 🎯 Próximos Passos

1. Personalize o conteúdo em `script.js`
2. Adicione seus podcasts, cursos e artigos
3. Configure suas redes sociais
4. Teste localmente
5. Faça o deploy no Magalu Cloud
6. Compartilhe seu portfolio! 🎉

## 📝 Notas

- O site é totalmente estático, não requer servidor
- Todos os dados estão no arquivo `script.js` para fácil edição
- O design é responsivo e funciona em todos os dispositivos
- Não há dependências externas além das fontes do Google Fonts

## 🐛 Troubleshooting

**Problema**: Página não carrega após deploy
- Verifique se o `index.html` está configurado como index document
- Verifique as permissões do bucket
- Verifique se os arquivos foram enviados corretamente

**Problema**: Estilos não aparecem
- Verifique se o caminho do `styles.css` está correto
- Verifique as permissões de leitura do arquivo CSS

**Problema**: JavaScript não funciona
- Verifique o console do navegador para erros
- Verifique se o `script.js` foi carregado corretamente

## 📄 Licença

Este projeto é de código aberto e está disponível para uso pessoal e comercial.

---

Feito com ❤️ para comunidades de tecnologia
