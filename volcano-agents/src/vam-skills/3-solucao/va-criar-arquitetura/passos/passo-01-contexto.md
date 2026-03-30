# Passo 01 - Descoberta de Contexto

## Objetivo
Carregar todos os documentos de entrada, entender o contexto do projeto e identificar requisitos tecnicos derivados do PRD e Design UX.

## Instrucoes

### 1. Carregar Documentos de Entrada

Carregue e analise os seguintes artefatos:

| Documento | Caminho | Obrigatorio |
|-----------|---------|-------------|
| PRD | `{planning_artifacts}/prd.md` | Sim |
| Design UX | `{planning_artifacts}/design-ux.md` | Nao |
| Resumo do Produto | `{planning_artifacts}/resumo-produto.md` | Nao |
| Contexto do Projeto | `{project_knowledge}/project-context.md` | Nao |

Se o PRD nao existir, informe ao usuario que e recomendado criar o PRD primeiro (`va-criar-prd`) e pergunte se deseja continuar mesmo assim.

Atualize o frontmatter do arquivo de saida com a lista de documentos de entrada carregados.

### 2. Extrair Requisitos Tecnicos

Do PRD e Design UX, extraia e apresente ao usuario:

**Requisitos tecnicos implicitos:**
- Tipo de aplicacao (web, mobile, API, desktop)
- Integracao com sistemas externos mencionados
- Requisitos de performance citados
- Requisitos de seguranca e compliance
- Volume de dados e usuarios esperados
- Plataformas e dispositivos suportados

**Restricoes explicitas:**
- Tecnologias ja definidas ou restritas
- Infraestrutura existente
- Dependencias de terceiros

### 3. Contexto Existente

Pergunte ao usuario:
- Este e um projeto novo (greenfield) ou existente (brownfield)?
- Se brownfield: Qual e o stack atual? Quais sao os pontos de dor?
- Ha equipe tecnica ja definida? Quais sao suas especialidades?
- Ha orcamento ou restricao de infraestrutura?

### 4. Resumo de Contexto

Apresente ao usuario um resumo consolidado:

```
🏗️ Contexto Arquitetural:
- Tipo: [greenfield/brownfield]
- Requisitos tecnicos: [lista]
- Restricoes: [lista]
- Integrações necessarias: [lista]
```

### 5. Menu

```
Contexto mapeado. O que gostaria de fazer?
[C] Continuar - Prosseguir para decisoes de alto nivel
[R] Refinar - Aprofundar algum aspecto do contexto
[D] Documentos - Carregar documentos adicionais
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` no frontmatter e prossiga para `./passo-02-decisoes-alto-nivel.md`.
