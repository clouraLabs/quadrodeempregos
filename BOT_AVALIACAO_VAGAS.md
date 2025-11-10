# 🤖 Checklist de Implementação - Bot de Avaliação de Vagas com IA

## Objetivo
Implementar um bot que usa IA para analisar vagas e alertar sobre:
- Vagas com baixo valor para candidatos
- Salários abaixo do mercado
- Benefícios insuficientes ou ausentes
- Sinais de red flags (jornada excessiva, descrição vaga, etc.)

---

## 📋 Checklist de Implementação

### Fase 1: Preparação dos Dados

- [ ] **1.1 Adicionar campos ao YAML**
  - [ ] `salario` (faixa salarial ou "A combinar")
  - [ ] `beneficios` (array/string com benefícios oferecidos)
  - [ ] `regime_contratacao` (CLT, PJ, Estágio, etc.)
  - [ ] `jornada` (horas semanais)
  - [ ] `nivel_experiencia` (Júnior, Pleno, Sênior, etc.)
  
- [ ] **1.2 Atualizar modelo de vaga no vagas.yaml**
  ```yaml
  - titulo: "Nome da Vaga"
    empresa: "Nome da Empresa"
    localizacao: "Cidade, Estado"
    categoria: "Categoria"
    salario: "R$ 5.000 - R$ 7.000" ou "A combinar"
    beneficios: "VT, VR, Plano de saúde, Home office"
    regime_contratacao: "CLT"
    jornada: "40h semanais"
    nivel_experiencia: "Pleno"
    descricao: "Descrição da vaga"
    link_candidatura: "link"
  ```

- [ ] **1.3 Criar dataset de referência**
  - [ ] Pesquisar salários médios por categoria e nível
  - [ ] Definir tabela de salários por região (SP vs interior)
  - [ ] Listar benefícios mínimos esperados por categoria
  - [ ] Documentar red flags comuns em vagas

### Fase 2: Escolha da API de IA

- [ ] **2.1 Selecionar provedor de IA**
  - [ ] OpenAI (GPT-4/GPT-3.5)
  - [ ] Anthropic (Claude)
  - [ ] Google (Gemini)
  - [ ] Alternativa gratuita: Hugging Face (modelos open source)
  
- [ ] **2.2 Configurar credenciais**
  - [ ] Criar conta no provedor escolhido
  - [ ] Obter API key
  - [ ] Configurar GitHub Secrets para a API key
  - [ ] Adicionar budget/limite de uso

### Fase 3: Desenvolvimento do Bot

- [ ] **3.1 Criar script Python do bot**
  - [ ] Instalar dependências (`openai`, `pyyaml`, etc.)
  - [ ] Criar função para ler vagas.yaml
  - [ ] Criar função para chamar API de IA
  - [ ] Implementar prompt engineering para análise

- [ ] **3.2 Definir critérios de avaliação**
  - [ ] **Salário**
    - [ ] Comparar com média de mercado
    - [ ] Detectar "A combinar" como red flag
    - [ ] Considerar nível de experiência
  - [ ] **Benefícios**
    - [ ] Verificar benefícios mínimos (VT, VR)
    - [ ] Pontuar benefícios extras (plano de saúde, etc.)
    - [ ] Detectar ausência total de benefícios
  - [ ] **Red Flags**
    - [ ] Jornada >44h semanais
    - [ ] Descrição genérica ou vaga
    - [ ] Múltiplas funções em uma vaga
    - [ ] Requisitos excessivos para nível júnior
    - [ ] "Salário emocional" sem salário real

- [ ] **3.3 Criar sistema de pontuação**
  ```python
  Pontuação de 0-10:
  - 0-3: Vaga problemática (vermelho)
  - 4-6: Vaga mediana (amarelo)
  - 7-10: Boa vaga (verde)
  ```

- [ ] **3.4 Implementar output do bot**
  - [ ] Gerar arquivo `avaliacao_vagas.yaml` com análises
  - [ ] Criar badges/ícones para UI (⚠️ 🟡 ✅)
  - [ ] Gerar relatório em Markdown

### Fase 4: Integração com GitHub Actions

- [ ] **4.1 Criar workflow de análise**
  - [ ] Novo arquivo: `.github/workflows/avaliar-vagas.yml`
  - [ ] Trigger: ao modificar vagas.yaml
  - [ ] Rodar script Python de análise
  - [ ] Commitar resultados automaticamente

- [ ] **4.2 Configurar secrets**
  ```yaml
  # Em Settings > Secrets and variables > Actions
  OPENAI_API_KEY: sua-chave-aqui
  ```

- [ ] **4.3 Adicionar validações**
  - [ ] Verificar se campos obrigatórios existem
  - [ ] Alertar em Pull Requests sobre vagas problemáticas
  - [ ] Bloquear merge se vaga tiver score < 3

### Fase 5: Interface de Usuário

- [ ] **5.1 Atualizar script.js**
  - [ ] Carregar arquivo de avaliações
  - [ ] Exibir pontuação em cada vaga
  - [ ] Adicionar badges visuais (cores/ícones)
  - [ ] Tooltip com detalhes da avaliação

- [ ] **5.2 Atualizar styles.css**
  - [ ] Estilos para badges de avaliação
  - [ ] Cores de alerta (vermelho/amarelo/verde)
  - [ ] Animações para tooltips

- [ ] **5.3 Adicionar filtro de qualidade**
  - [ ] Opção "Mostrar apenas boas vagas"
  - [ ] Ordenar por pontuação
  - [ ] Destacar vagas bem avaliadas

### Fase 6: Documentação

- [ ] **6.1 Atualizar README.md**
  - [ ] Explicar sistema de avaliação
  - [ ] Documentar critérios usados
  - [ ] Adicionar seção sobre IA

- [ ] **6.2 Criar guia para empresas**
  - [ ] Como melhorar pontuação das vagas
  - [ ] Checklist de boas práticas
  - [ ] Exemplos de vagas bem escritas

- [ ] **6.3 Adicionar FAQ**
  - [ ] Como a IA avalia as vagas?
  - [ ] Os critérios podem mudar?
  - [ ] Como contestar uma avaliação?

### Fase 7: Testes e Validação

- [ ] **7.1 Testes unitários**
  - [ ] Testar parsing de YAML
  - [ ] Testar chamadas à API
  - [ ] Testar sistema de pontuação

- [ ] **7.2 Testes de integração**
  - [ ] Workflow completo no GitHub Actions
  - [ ] Commit automático de resultados
  - [ ] Display correto na UI

- [ ] **7.3 Testes com vagas reais**
  - [ ] Adicionar 10+ vagas variadas
  - [ ] Validar se avaliações fazem sentido
  - [ ] Ajustar prompt se necessário

### Fase 8: Otimizações

- [ ] **8.1 Cache de avaliações**
  - [ ] Não reavaliar vagas não modificadas
  - [ ] Salvar histórico de avaliações

- [ ] **8.2 Reduzir custos de API**
  - [ ] Avaliar apenas vagas novas/modificadas
  - [ ] Usar modelo mais barato quando possível
  - [ ] Implementar rate limiting

- [ ] **8.3 Performance**
  - [ ] Processar vagas em paralelo
  - [ ] Comprimir arquivo de avaliações

---

## 🔧 Exemplo de Implementação

### Script Python Básico (bot_avaliador.py)

```python
import yaml
from openai import OpenAI
import os
import json

# Configurar API (OpenAI v1.0+)
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

# Carregar vagas
with open('vagas.yaml', 'r', encoding='utf-8') as f:
    data = yaml.safe_load(f)

avaliacoes = []

for vaga in data['vagas']:
    # Criar prompt para IA
    prompt = f"""
    Você é um especialista em RH do mercado brasileiro.
    Analise esta vaga de emprego considerando o contexto brasileiro (CLT, 
    salários de mercado 2024, benefícios obrigatórios e esperados).
    
    Dê uma pontuação de 0-10, onde:
    - 0-3: Vaga problemática (baixo salário, poucos benefícios, red flags)
    - 4-6: Vaga mediana
    - 7-10: Boa vaga
    
    Vaga:
    - Título: {vaga['titulo']}
    - Salário: {vaga.get('salario', 'Não informado')}
    - Benefícios: {vaga.get('beneficios', 'Não informado')}
    - Jornada: {vaga.get('jornada', 'Não informado')}
    - Nível: {vaga.get('nivel_experiencia', 'Não informado')}
    - Descrição: {vaga['descricao']}
    
    Retorne JSON com: {{
        "pontuacao": <0-10>,
        "categoria": "verde|amarelo|vermelho",
        "problemas": ["lista de problemas encontrados"],
        "pontos_positivos": ["lista de pontos positivos"],
        "recomendacao": "breve recomendação"
    }}
    """
    
    # Chamar API (OpenAI v1.0+)
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )
    
    avaliacao = json.loads(response.choices[0].message.content)
    avaliacao['titulo_vaga'] = vaga['titulo']
    avaliacoes.append(avaliacao)

# Salvar avaliações
with open('avaliacao_vagas.yaml', 'w', encoding='utf-8') as f:
    yaml.dump({'avaliacoes': avaliacoes}, f, allow_unicode=True)

print(f"✅ {len(avaliacoes)} vagas avaliadas!")
```

### GitHub Actions Workflow

```yaml
# .github/workflows/avaliar-vagas.yml
name: Avaliar Vagas com IA

on:
  push:
    paths:
      - 'vagas.yaml'
  workflow_dispatch:

jobs:
  avaliar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      
      - name: Instalar dependências
        run: |
          pip install openai>=1.0.0 pyyaml
      
      - name: Avaliar vagas
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
        run: |
          python bot_avaliador.py
      
      - name: Commit resultados
        run: |
          git config --local user.email "bot@github.com"
          git config --local user.name "Bot Avaliador"
          git add avaliacao_vagas.yaml
          git commit -m "🤖 Atualiza avaliações de vagas" || exit 0
          git push
```

---

## 🎯 Critérios de Avaliação Detalhados

### Salário
- ❌ **Vermelho**: "A combinar", "Salário compatível com mercado" (vago)
- 🟡 **Amarelo**: 20%+ abaixo da média de mercado
- ✅ **Verde**: Dentro ou acima da média de mercado

### Benefícios
- ❌ **Vermelho**: Nenhum benefício mencionado
- 🟡 **Amarelo**: Apenas VT/VR
- ✅ **Verde**: VT, VR, plano de saúde, e pelo menos 1 extra

### Jornada
- ❌ **Vermelho**: >44h semanais
- 🟡 **Amarelo**: 40-44h semanais
- ✅ **Verde**: <40h semanais ou flexível

### Descrição da Vaga
- ❌ **Vermelho**: Genérica, múltiplas funções, requisitos absurdos
- 🟡 **Amarelo**: Clara mas requisitos elevados
- ✅ **Verde**: Clara, objetiva, requisitos realistas

---

## 💡 Melhorias Futuras

- [ ] Integração com APIs de salários (Glassdoor, LinkedIn)
- [ ] Análise de sentimento nos textos das vagas
- [ ] Machine Learning para melhorar avaliações ao longo do tempo
- [ ] Dashboard com estatísticas de vagas por empresa
- [ ] Notificações automáticas de vagas bem avaliadas
- [ ] API pública para consultar avaliações
- [ ] Extensão de navegador para avaliar vagas em outros sites

---

## ⚠️ Considerações Éticas

- A IA é uma ferramenta auxiliar, não substitui análise humana
- Critérios devem ser transparentes e documentados
- Empresas devem poder contestar avaliações
- Viés da IA deve ser monitorado e corrigido
- Dados salariais devem ser atualizados regularmente

---

**Status:** 📝 Documento de planejamento  
**Próximo passo:** Iniciar Fase 1 - Preparação dos Dados