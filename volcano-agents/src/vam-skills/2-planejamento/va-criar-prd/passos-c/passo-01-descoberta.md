# Passo 01 - Descoberta e Contexto

## Objetivo
Coletar todo o contexto disponivel e iniciar a conversa de descoberta com o usuario para entender o problema fundamental que o produto resolve.

## Instrucoes

### 1. Carregar Contexto Existente

Procure e carregue os seguintes artefatos se existirem:
- `{planning_artifacts}/resumo-produto.md` - Resumo do produto
- `{planning_artifacts}/prfaq.md` - PRFAQ Working Backwards
- `{project_knowledge}/project-context.md` - Contexto do projeto existente
- Qualquer arquivo de brainstorming em `{output_folder}/brainstorming/`

Se encontrou artefatos, apresente um resumo ao usuario do que ja existe e pergunte se quer usar como base.

### 2. Conversa de Descoberta

Conduza uma entrevista de descoberta cobrindo estas areas. NAO preencha respostas - extraia do usuario:

**Bloco A - O Problema**
- Qual problema voce esta tentando resolver?
- Quem sente esse problema mais intensamente?
- Como essas pessoas resolvem esse problema hoje?
- Qual a frequencia e severidade do problema?

**Bloco B - A Oportunidade**
- Por que agora e o momento certo?
- Qual e o tamanho do mercado/oportunidade?
- Existe validacao do problema (entrevistas, dados, metricas)?

**Bloco C - Restricoes Conhecidas**
- Ha restricoes tecnicas ja conhecidas?
- Ha restricoes de prazo ou orcamento?
- Ha restricoes regulatorias ou de compliance?

### 3. Documentar Descobertas

Apos coletar as respostas, resuma as descobertas e confirme com o usuario:

```
📋 Resumo da Descoberta:
- Problema: [resumo]
- Publico: [resumo]
- Oportunidade: [resumo]
- Restricoes: [resumo]
```

### 4. Menu

Apresente ao usuario:

```
O que gostaria de fazer?
[C] Continuar - Prosseguir para definicao de visao e problema
[R] Refinar - Aprofundar algum ponto da descoberta
[V] Voltar - Refazer a conversa de descoberta
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` no frontmatter do arquivo de saida e prossiga para `./passo-02-problema-e-visao.md`.
