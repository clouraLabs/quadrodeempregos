# Conhecimento do Projeto - Quadro de Empregos

## Missão
Quadro de empregos estático, simples e acessível para não-técnicos, totalmente em português, com deploy automático via GitHub Pages.

## Stack Técnica
- **Frontend**: HTML5, CSS3, JavaScript vanilla (ES6+)
- **Dados**: YAML (vagas.yaml)
- **Deploy**: GitHub Actions + GitHub Pages
- **Dependências**: js-yaml (via CDN)

## Arquitetura
- Site 100% estático - sem backend, sem build step
- Dados em YAML para facilitar edição por não-técnicos
- JavaScript carrega YAML dinamicamente via fetch
- GitHub Actions valida YAML e faz deploy automático

## Princípios de Design
1. **Simplicidade**: Código mínimo, sem frameworks
2. **Acessibilidade**: Usuários não-técnicos podem editar vagas
3. **Segurança**: XSS prevention via escapeHtml()
4. **Performance**: Assets mínimos, sem dependências pesadas

## Regras de Edição
- **YAML**: Sempre 2 espaços de indentação (nunca tabs)
- **Validação**: GitHub Actions valida sintaxe antes do deploy
- **Segurança**: Todos os valores de vagas são sanitizados via escapeHtml()
- **Links**: Aceita mailto: e https:// para candidaturas

## Funcionalidades
- Busca em tempo real (título, empresa, localização, descrição)
- Filtro por categoria
- Design responsivo (mobile-first)
- Animações suaves (hover, transições)

## Manutenção
- **Adicionar vaga**: Editar vagas.yaml no GitHub
- **Deploy**: Automático via push para main
- **Tempo de deploy**: 1-2 minutos
- **Validação**: Python valida YAML no CI/CD

## Problemas Conhecidos
- CORS: arquivo YAML não carrega via file:// - sempre usar servidor local para testes
- CDN: js-yaml depende de CDN externo - considerar hospedar localmente para produção crítica

## Extensões Futuras
- Adicionar campo data_publicacao para ordenar vagas
- Paginação se ultrapassar 50 vagas
- RSS feed para novas vagas
- Sitemap.xml para SEO