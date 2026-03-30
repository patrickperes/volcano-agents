# Guia de Inicio Rapido - VA (Volcano Agents)

## Pre-requisitos

- IDE com suporte a agentes IA (Claude Code, Cursor, Windsurf, etc.)
- Projeto de software existente ou novo

## Instalacao

1. Copie a pasta `volcano-agents/` para seu projeto ou mantenha como referencia separada
2. Crie o diretorio `_va/` na raiz do seu projeto:

```bash
mkdir -p _va/vam _va/core _va/_config
```

3. Crie o arquivo de configuracao `_va/vam/config.yaml`:

```yaml
project_name: "Meu Projeto"
user_name: "Seu Nome"
communication_language: "Portugues"
document_output_language: "Portugues"
user_skill_level: "intermediario"
output_folder: "_va-output"
planning_artifacts: "_va-output/artefatos-planejamento"
implementation_artifacts: "_va-output/artefatos-implementacao"
project_knowledge: "docs"
```

4. Crie o arquivo `_va/core/config.yaml`:

```yaml
user_name: "Seu Nome"
communication_language: "Portugues"
```

## Primeiro Uso

No seu IDE, digite:

```
//VA-ajuda
```

Isso ativara o sistema de ajuda que analisa o estado do seu projeto e recomenda os proximos passos.

## Fluxo Recomendado

### Para projetos novos (greenfield):

1. `//VA-agente-analista` - Comece com Maria para brainstorming e analise
2. `//VA-agente-gp` - Peca a Joao para criar o PRD
3. `//VA-agente-designer-ux` - Sandra cria o design UX
4. `//VA-agente-arquiteto` - Vicente define a arquitetura
5. `//VA-agente-sm` - Roberto planeja o sprint
6. `//VA-agente-dev` - Amanda implementa as historias

### Para projetos existentes (brownfield):

1. `//VA-agente-redator-tecnico` - Patricia documenta o projeto existente
2. Continue com o fluxo acima a partir do passo relevante

### Para tarefas rapidas:

```
//VA-dev-rapido
```
Bruno cuida de tudo - da spec a implementacao.

## Dicas

- Use `//VA-modo-festa` para obter perspectivas de multiplos agentes sobre decisoes importantes
- Cada agente pode ser chamado independentemente a qualquer momento
- Documente seu projeto com `//VA-agente-redator-tecnico` para que os outros agentes tenham mais contexto
