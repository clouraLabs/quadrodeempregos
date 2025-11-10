# 📝 Como Adicionar Vagas - Guia Passo a Passo

## Para Usuários Não Técnicos

Este guia vai te ensinar a adicionar novas vagas de emprego ao site, mesmo sem conhecimento técnico!

## 🎯 Passo 1: Abrir o Arquivo de Vagas

1. Acesse o repositório no GitHub
2. Clique no arquivo chamado **`vagas.yaml`**
3. Clique no ícone de **lápis** (Edit this file) no canto superior direito

## ✏️ Passo 2: Adicionar a Nova Vaga

1. Role até o **final do arquivo**
2. Depois da última vaga, adicione uma **linha em branco**
3. Copie e cole este modelo:

```yaml
  - titulo: "COLOQUE O TÍTULO AQUI"
    empresa: "NOME DA EMPRESA"
    localizacao: "CIDADE, ESTADO"
    categoria: "CATEGORIA"
    descricao: "DESCREVA A VAGA AQUI"
    link_candidatura: "EMAIL OU LINK"
```

## 📋 Passo 3: Preencher as Informações

Substitua os textos em MAIÚSCULAS com as informações reais:

### Exemplo de vaga preenchida:

```yaml
  - titulo: "Assistente Administrativo"
    empresa: "Empresa XYZ Ltda"
    localizacao: "São Paulo, SP"
    categoria: "Administrativo"
    descricao: "Estamos buscando assistente administrativo com experiência em rotinas de escritório e atendimento ao cliente."
    link_candidatura: "mailto:rh@empresaxyz.com.br?subject=Vaga Assistente"
```

## 🏷️ Categorias Disponíveis

Escolha uma destas categorias (ou crie uma nova):
- Tecnologia
- Marketing
- Design
- Gestão
- Vendas
- Administrativo
- Recursos Humanos
- Financeiro
- Atendimento
- Outro

## 🔗 Tipo de Link de Candidatura

Você pode usar:

**Email:**
```yaml
link_candidatura: "mailto:rh@empresa.com?subject=Candidatura"
```

**Formulário Online:**
```yaml
link_candidatura: "https://forms.gle/seu-formulario"
```

**Página de Carreiras:**
```yaml
link_candidatura: "https://empresa.com.br/carreiras/vaga-123"
```

## ⚠️ REGRAS IMPORTANTES

### ✅ FAÇA:
- Use **2 espaços** antes de cada linha (exceto o traço `-`)
- Mantenha as **aspas duplas** em todos os valores
- Coloque cada informação em sua **própria linha**
- Verifique se não há **erros de digitação**

### ❌ NÃO FAÇA:
- Não use a tecla **Tab** (use espaços!)
- Não remova as **aspas**
- Não altere a **estrutura** (titulo:, empresa:, etc.)
- Não misture aspas simples e duplas

## 💾 Passo 4: Salvar as Mudanças

1. Role até o **final da página**
2. Em "Commit changes", adicione uma mensagem como:
   - "Adiciona vaga de Assistente Administrativo"
   - "Nova vaga na empresa XYZ"
3. Clique no botão verde **"Commit changes"**

## ⏱️ Passo 5: Aguardar a Publicação

- O site será **atualizado automaticamente**
- Aguarde **1 a 2 minutos**
- Acesse o site e veja a nova vaga publicada!

## 🔍 Verificar se Funcionou

1. Vá para a aba **"Actions"** no GitHub
2. Você verá um processo rodando (círculo amarelo) ou completo (check verde)
3. Quando aparecer o **check verde**, sua vaga está no ar!

## 🗑️ Como Remover uma Vaga

1. Abra o arquivo `vagas.yaml`
2. Clique em **Edit**
3. Delete **todas as linhas** da vaga (do `-` até `link_candidatura`)
4. Faça **Commit** das mudanças

## ✏️ Como Editar uma Vaga Existente

1. Abra o arquivo `vagas.yaml`
2. Clique em **Edit**
3. Encontre a vaga que deseja editar
4. Altere apenas as informações entre aspas
5. Faça **Commit** das mudanças

## 🆘 Problemas?

### "A vaga não apareceu no site"
- Aguarde mais 2-3 minutos
- Atualize a página (F5 ou Ctrl+R)
- Verifique se não há erros no arquivo

### "Apareceu um erro ao fazer commit"
- Provavelmente erro de sintaxe YAML
- Verifique a indentação (espaços)
- Confirme que todas as aspas estão fechadas
- Compare com uma vaga que já está funcionando

### "Não sei se fiz certo"
- Não se preocupe! É difícil quebrar algo permanentemente
- Você pode sempre voltar atrás clicando em "History"
- Em caso de dúvida, peça ajuda abrindo uma Issue

## 📞 Precisa de Ajuda?

Se tiver qualquer dúvida:
1. Leia este guia novamente com calma
2. Veja os exemplos de vagas já cadastradas
3. Abra uma Issue no GitHub descrevendo o problema

---

**Lembre-se:** É normal cometer erros no início. Com a prática, você vai pegar o jeito! 💪