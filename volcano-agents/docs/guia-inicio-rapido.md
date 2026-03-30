# Guia de Inicio Rapido - VA (Volcano Agents)

## Pre-requisitos

- Node.js >= 18
- IDE com suporte a agentes IA (Claude Code, Cursor, VS Code, Augment Code, Kiro, Trae)

## Instalacao

### Via npx (recomendado)

```bash
npx volcano-agents install
```

O instalador interativo vai perguntar:
1. Diretorio de instalacao
2. Quais IDEs voce usa
3. Seu nome (para os agentes usarem)

### Instalacao rapida (sem perguntas)

```bash
npx volcano-agents install --full
```

### Instalacao com opcoes

```bash
npx volcano-agents install --directory ./meu-projeto --tools claude-code,cursor --user-name "Seu Nome" -y
```

### IDEs suportados

- `claude-code` - Claude Code
- `cursor` - Cursor
- `vscode` - VS Code (GitHub Copilot)
- `augment-code` - Augment Code
- `kiro` - Kiro
- `trae` - Trae

## Verificar Instalacao

```bash
npx volcano-agents status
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

## Outros Comandos do CLI

```bash
npx volcano-agents list            # Listar agentes e skills
npx volcano-agents list --agents   # Listar apenas agentes
npx volcano-agents uninstall       # Remover VA do projeto
```

## Dicas

- Use `//VA-modo-festa` para obter perspectivas de multiplos agentes sobre decisoes importantes
- Cada agente pode ser chamado independentemente a qualquer momento
- Documente seu projeto com `//VA-agente-redator-tecnico` para que os outros agentes tenham mais contexto
- Para atualizar, basta rodar `npx volcano-agents install` novamente - os arquivos serao sobrescritos preservando suas configuracoes
