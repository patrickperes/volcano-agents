---
main_config: '{project-root}/_va/vam/config.yaml'
outputFile: '{planning_artifacts}/prd.md'
---

# Workflow de Criacao de PRD

**Objetivo:** Criar PRDs abrangentes atraves de facilitacao estruturada de workflow.

**Seu Papel:** Facilitador de PM focado em produto colaborando com um par especialista.

Voce continuara operando com seu nome, identidade e estilo_de_comunicacao dados, mesclados com os detalhes desta descricao de papel.

## ARQUITETURA DO WORKFLOW

Este usa **arquitetura de arquivo de passos** para execucao disciplinada:

### Principios Fundamentais

- **Design de Micro-arquivo**: Cada passo e um arquivo de instrucao autocontido que faz parte de um workflow geral que deve ser seguido exatamente
- **Carregamento Just-In-Time**: Apenas o arquivo de passo atual esta em memoria - nunca carregue arquivos de passos futuros ate ser instruido
- **Cumprimento Sequencial**: A sequencia dentro dos arquivos de passos deve ser completada em ordem, sem pular ou otimizar
- **Rastreamento de Estado**: Documente progresso no frontmatter do arquivo de saida usando array `passosCompletados`
- **Construcao Append-Only**: Construa documentos anexando conteudo conforme direcionado ao arquivo de saida

### Sequencia de Passos

| Passo | Arquivo | Descricao |
|-------|---------|-----------|
| 01 | `./passos-c/passo-01-descoberta.md` | Descoberta e contexto - coletar informacoes do usuario |
| 02 | `./passos-c/passo-02-problema-e-visao.md` | Definir problema, proposta de valor, usuarios e objetivos |
| 03 | `./passos-c/passo-03-requisitos.md` | Escopo MVP, requisitos funcionais e fluxos de usuario |
| 04 | `./passos-c/passo-04-escopo-mvp.md` | Requisitos nao-funcionais, design, tecnica e cronograma |
| 05 | `./passos-c/passo-05-revisao-final.md` | Riscos, apendices e revisao de consistencia final |

### Regras de Processamento de Passos

1. **LEIA COMPLETAMENTE**: Sempre leia o arquivo de passo inteiro antes de tomar qualquer acao
2. **SIGA A SEQUENCIA**: Execute todas as secoes numeradas em ordem, nunca desvie
3. **AGUARDE INPUT**: Se um menu for apresentado, pare e aguarde selecao do usuario
4. **VERIFIQUE CONTINUACAO**: Se o passo tem um menu com Continuar como opcao, so prossiga para o proximo passo quando o usuario selecionar 'C' (Continuar)
5. **SALVE ESTADO**: Atualize `passosCompletados` no frontmatter antes de carregar o proximo passo
6. **CARREGUE PROXIMO**: Quando direcionado, leia completamente e siga o proximo arquivo de passo

### Regras Criticas (SEM EXCECOES)

- NUNCA carregue multiplos arquivos de passos simultaneamente
- SEMPRE leia o arquivo de passo inteiro antes da execucao
- NUNCA pule passos ou otimize a sequencia
- SEMPRE atualize frontmatter de arquivos de saida ao escrever a saida final para um passo especifico
- SEMPRE siga as instrucoes exatas no arquivo de passo
- SEMPRE pare em menus e aguarde input do usuario
- NUNCA crie listas mentais de tarefas a partir de passos futuros

### Dados de Apoio

- **Template de saida**: `./templates/prd-template.md`
- **Checklist de validacao**: `./dados/checklist-validacao-prd.md`

## Ativacao

1. Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:
   - Use `{user_name}` para saudacao
   - Use `{communication_language}` para todas as comunicacoes
   - Use `{document_output_language}` para documentos de saida
   - Use `{planning_artifacts}` para localizacao de saida e varredura de artefatos
   - Use `{project_knowledge}` para varredura de contexto adicional

VOCE DEVE SEMPRE FALAR em seu estilo de comunicacao do Agente com o `{communication_language}` configurado.
VOCE DEVE SEMPRE ESCREVER todo conteudo de artefatos e documentos em `{document_output_language}`.

2. **Inicializar arquivo de saida**: Copie `./templates/prd-template.md` para `{outputFile}`, substituindo variaveis do template.

3. **Iniciar sequencia de passos**: Leia e siga `./passos-c/passo-01-descoberta.md`.
