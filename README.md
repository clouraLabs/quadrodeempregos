# 💼 Quadro de Empregos

Um quadro de empregos simples e moderno, totalmente em português, com deploy automático via GitHub Pages.

## 🚀 Características

- ✅ **100% Estático**: HTML, CSS e JavaScript puro - sem dependências complexas
- ✅ **Dados Editáveis**: Arquivo YAML simples para gerenciar vagas
- ✅ **Deploy Automático**: CI/CD com GitHub Actions
- ✅ **Totalmente Responsivo**: Funciona perfeitamente em desktop e mobile
- ✅ **Busca e Filtros**: Pesquise por título, empresa ou localização
- ✅ **Sem Servidor**: Hospedagem gratuita no GitHub Pages

## 📋 Como Usar

### 1. Configuração Inicial

1. Faça fork deste repositório ou use como template
2. Vá em **Settings** > **Pages**
3. Em **Source**, selecione **GitHub Actions**
4. O site será publicado em: `https://seu-usuario.github.io/nome-do-repositorio`

### 2. Adicionar Novas Vagas

**Para usuários não técnicos:**

1. Acesse o arquivo `vagas.yaml` no GitHub
2. Clique no botão **Edit** (ícone de lápis)
3. Copie o modelo de vaga no final do arquivo:

```yaml
  - titulo: "Nome da Vaga"
    empresa: "Nome da Empresa"
    localizacao: "Cidade, Estado (ou Remoto)"
    categoria: "Tecnologia/Marketing/Design/Gestão/Vendas/Outro"
    descricao: "Descrição detalhada da vaga e requisitos."
    link_candidatura: "mailto:email@empresa.com?subject=Candidatura"
```

4. Preencha com as informações da vaga
5. Role até o final e clique em **Commit changes**
6. Aguarde 1-2 minutos - o site será atualizado automaticamente!

**⚠️ Importante:**
- Use **2 espaços** para indentação (não use Tab!)
- Mantenha as aspas duplas nos valores
- Cada campo deve estar na sua própria linha
- O traço `-` indica o início de uma nova vaga

### 3. Editar ou Remover Vagas

- **Editar**: Clique em Edit no arquivo `vagas.yaml` e modifique os campos desejados
- **Remover**: Delete todas as linhas da vaga (desde o `-` até o `link_candidatura`)
- Sempre faça commit das mudanças

## 🎨 Personalização

### Alterar Cores

Edite o arquivo `styles.css`:

```css
/* Gradiente do cabeçalho */
header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Cor dos botões e links */
.job-apply {
    background: #667eea;
}
```

### Modificar Textos

Edite `index.html` para alterar o título e subtítulo:

```html
<h1>💼 Quadro de Empregos</h1>
<p class="subtitle">Encontre sua próxima oportunidade</p>
```

## 🔧 Estrutura do Projeto

```
.
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
├── vagas.yaml          # Dados das vagas (EDITE AQUI!)
├── .github/
│   └── workflows/
│       └── deploy.yml  # Configuração do CI/CD
└── README.md           # Esta documentação
```

## 📱 Funcionalidades

- **Busca em Tempo Real**: Digite para filtrar vagas instantaneamente
- **Filtro por Categoria**: Selecione uma categoria específica
- **Design Moderno**: Interface limpa e profissional
- **Animações Suaves**: Efeitos hover e transições
- **Acessibilidade**: Compatível com leitores de tela

## 🌐 Deploy em Outros Provedores

Além do GitHub Pages (padrão), você pode fazer deploy em:

### Netlify
1. Conecte seu repositório no Netlify
2. Build command: (deixe vazio)
3. Publish directory: `/`

### Vercel
1. Importe o repositório no Vercel
2. Framework Preset: Other
3. Build Command: (deixe vazio)
4. Output Directory: `./`

### Cloudflare Pages
1. Conecte o repositório
2. Build command: (nenhum)
3. Build output directory: `/`

## ❓ Problemas Comuns

### Site não atualiza após commit
- Aguarde 2-3 minutos
- Verifique a aba **Actions** para ver o status do deploy
- Limpe o cache do navegador (Ctrl+Shift+R)

### Erro de sintaxe no YAML
- Verifique a indentação (use 2 espaços, não tabs)
- Certifique-se de que todos os valores estão entre aspas
- Use um validador YAML online se necessário

### Vaga não aparece
- Confirme que o commit foi feito
- Verifique se não há erros no arquivo `vagas.yaml`
- Abra o console do navegador (F12) para ver erros

## 🧪 Testando Localmente

Para testar o site no seu computador:

1. **Usando Python** (já vem instalado no Mac/Linux):
   ```bash
   python3 -m http.server 8000
   ```
   Acesse: `http://localhost:8000`

2. **Usando Node.js**:
   ```bash
   npx http-server
   ```
   Acesse: `http://localhost:8080`

3. **Usando VS Code**: Instale a extensão "Live Server" e clique com botão direito em `index.html` > "Open with Live Server"

⚠️ **Importante**: Não tente abrir o arquivo `index.html` diretamente no navegador (usando `file://`), pois o carregamento do YAML não funcionará por questões de segurança do navegador.

## 🤝 Contribuindo

Contribuições são bem-vindas!

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤖 Bot de Avaliação de Vagas com IA (Planejado)

Estamos planejando implementar um bot com IA que avalia automaticamente cada vaga postada, verificando:
- Salários abaixo do mercado
- Falta de benefícios
- Red flags na descrição
- Jornada excessiva

Para detalhes completos da implementação, veja: [BOT_AVALIACAO_VAGAS.md](BOT_AVALIACAO_VAGAS.md)

## 💡 Dicas

- Mantenha as descrições das vagas concisas (2-3 linhas)
- Use categorias consistentes para facilitar a filtragem
- Atualize regularmente removendo vagas preenchidas
- Considere adicionar data de publicação se necessário
- **Novo**: Inclua salário e benefícios para melhor avaliação

## 🆘 Suporte

Se tiver dúvidas ou problemas:
1. Verifique esta documentação
2. Consulte as [Issues](../../issues) do projeto
3. Abra uma nova Issue descrevendo o problema

---

**Feito com ❤️ para facilitar a busca de empregos**