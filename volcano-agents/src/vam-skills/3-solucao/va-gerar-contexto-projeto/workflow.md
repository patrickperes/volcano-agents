# Workflow de Geracao de Contexto do Projeto

**Objetivo:** Produzir um arquivo project-context.md otimizado para consumo por agentes IA.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Varredura
- Analise estrutura de diretorios
- Identifique stack tecnologico
- Detecte padroes e convencoes

### Passo 2 - Compilar Contexto
Produza project-context.md com:
- Visao geral do projeto
- Stack e dependencias principais
- Estrutura de diretorios anotada
- Padroes de codigo e convencoes
- Fluxos de dados principais
- Instrucoes de desenvolvimento

### Passo 3 - Salvar
Salve em `{project_knowledge}/project-context.md`
