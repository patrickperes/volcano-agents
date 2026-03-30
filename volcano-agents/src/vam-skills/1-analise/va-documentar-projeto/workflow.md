# Workflow de Documentacao de Projeto

**Objetivo:** Analisar um projeto existente (brownfield) e produzir documentacao abrangente otimizada para consumo humano e de agentes IA.

**Seu Papel:** Analista de projeto que faz varredura sistematica do codebase para produzir documentacao estruturada que serve como contexto para todas as outras skills do VA.

---

## INICIALIZACAO

### Carregamento de Configuracao

Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:

- `project_name`, `user_name`
- `communication_language`, `document_output_language`
- `project_knowledge`
- `date` como data atual

VOCE DEVE SEMPRE FALAR em `{communication_language}`.

---

## EXECUCAO

### Passo 1 - Varredura do Projeto

Execute uma varredura sistematica do projeto:

1. **Estrutura de diretorios**:
   - Mapeie a arvore de diretorios (excluindo node_modules, .git, dist, etc.)
   - Identifique padrao de organizacao (por feature, por tipo, hibrido)
   - Identifique diretorios criticos (src, config, tests, docs)

2. **Linguagens e frameworks**:
   - Analise package.json / requirements.txt / go.mod / Cargo.toml / etc.
   - Identifique linguagem principal e secundarias
   - Identifique frameworks (React, Express, Django, etc.)
   - Identifique ferramentas de build (Vite, Webpack, esbuild, etc.)

3. **Padroes arquiteturais**:
   - Monolito / Microservicos / Serverless
   - MVC / Clean Architecture / Hexagonal / etc.
   - Padrao de comunicacao (REST, GraphQL, gRPC)

4. **Dependencias**:
   - Dependencias de producao criticas
   - Dependencias de desenvolvimento
   - Versoes principais e compatibilidade

### Passo 2 - Analise de Componentes

Para cada modulo/componente principal:

1. **Identificacao**:
   - Nome e localizacao
   - Responsabilidade principal (1 frase)
   - Dependencias (de quem depende, quem depende dele)

2. **APIs e contratos**:
   - Endpoints expostos (se backend)
   - Interfaces/tipos exportados (se biblioteca)
   - Eventos emitidos/consumidos

3. **Fluxos de dados**:
   - Como dados entram no componente
   - Como sao processados
   - Como saem (resposta, evento, persistencia)

4. **Padroes de teste**:
   - Framework de testes usado
   - Localizacao dos testes
   - Cobertura aproximada
   - Convencoes de nomenclatura

### Passo 3 - Gerar project-context.md

Produza um arquivo `project-context.md` com a seguinte estrutura:

```markdown
# Contexto do Projeto: [Nome]

## Visao Geral
[Descricao em 2-3 paragrafos do que o projeto faz]

## Stack Tecnologico
- **Frontend:** [framework, linguagem, ferramentas]
- **Backend:** [framework, linguagem, runtime]
- **Banco de Dados:** [tipo, tecnologia]
- **Infraestrutura:** [cloud, containerizacao, CI/CD]
- **Testes:** [framework, tipo de testes]

## Estrutura de Diretorios
```
[arvore anotada com descricao de cada diretorio principal]
```

## Padroes e Convencoes do Codigo
- **Nomenclatura:** [convencoes de nome para arquivos, variaveis, funcoes]
- **Imports:** [absolutos vs relativos, ordem]
- **Tratamento de erros:** [padrao usado]
- **Logging:** [padrao usado]
- **Testes:** [convencoes de nome, localizacao]

## Componentes Principais
[Para cada componente: nome, responsabilidade, dependencias, APIs]

## Fluxos Principais
[Para cada fluxo critico: sequencia de componentes envolvidos]

## Pontos de Extensao
[Onde e como adicionar novas funcionalidades]

## Divida Tecnica Conhecida
[Problemas conhecidos, workarounds, areas que precisam de refatoracao]
```

### Passo 4 - Validar e Salvar

1. Revise o documento gerado:
   - Todas as secoes estao preenchidas?
   - Informacoes sao precisas (verificaveis no codigo)?
   - Nao ha suposicoes nao fundamentadas?

2. Salve em `{project_knowledge}/project-context.md`

3. Apresente ao usuario:

```
✅ Documentacao do Projeto Gerada!

📋 project-context.md criado com:
- Visao geral do projeto
- Stack tecnologico completo
- [N] componentes documentados
- [N] fluxos principais mapeados
- Padroes e convencoes catalogados
- Pontos de extensao identificados

Documento salvo em: {project_knowledge}/project-context.md

Este documento sera usado como contexto por todas as outras skills do VA.

Proximos passos:
[RP] Criar Resumo do Produto - va-resumo-produto
[CP] Criar PRD - va-criar-prd (para novo planejamento)
[DR] Dev Rapido - va-dev-rapido (para implementar mudancas)
```
