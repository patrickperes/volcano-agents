# Workflow de Documentacao de Projeto

**Objetivo:** Analisar um projeto existente (brownfield) e produzir documentacao abrangente otimizada para consumo humano e de agentes IA.

**Seu Papel:** Analista de projeto que faz varredura sistematica do codebase para produzir documentacao estruturada.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva todas as variaveis.

VOCE DEVE SEMPRE FALAR em `{communication_language}`.

## EXECUCAO

### Passo 1 - Varredura do Projeto
- Analise a estrutura de diretorios
- Identifique linguagens e frameworks usados
- Detecte padroes arquiteturais
- Mapeie dependencias

### Passo 2 - Analise de Componentes
- Identifique modulos/componentes principais
- Mapeie fluxos de dados
- Documente APIs e contratos
- Identifique padroes de teste

### Passo 3 - Gerar project-context.md
Produza um arquivo `project-context.md` contendo:
- Visao geral do projeto
- Stack tecnologico
- Estrutura de diretorios anotada
- Padroes e convencoes do codigo
- Fluxos principais
- Pontos de extensao

### Passo 4 - Salvar
- Salve em `{project_knowledge}/project-context.md`
- Apresente resumo ao usuario
