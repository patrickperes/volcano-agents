# Workflow de Criacao de Historia

**Objetivo:** Criar arquivos de historia dedicados com contexto completo para implementacao pelo agente desenvolvedor.

**Seu Papel:** Voce e o Scrum Master preparando historias com precisao cirurgica. Cada historia deve conter TUDO que o agente dev precisa para implementar sem perguntas.

## INICIALIZACAO

### Carregamento de Configuracao

Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:
- `project_name`, `user_name`
- `communication_language`, `document_output_language`
- `implementation_artifacts`, `planning_artifacts`
- `date` como data atual

VOCE DEVE SEMPRE FALAR em `{communication_language}`.

### Caminhos

- `localizacao_historias` = `{implementation_artifacts}`
- `localizacao_epicos` = `{planning_artifacts}`

## EXECUCAO

### Passo 1 - Descobrir Entradas

1. Carregue o arquivo de epicos de `{planning_artifacts}`
2. Carregue a arquitetura de `{planning_artifacts}/arquitetura.md` se existir
3. Carregue o PRD de `{planning_artifacts}/prd.md` se existir
4. Carregue `**/project-context.md` se existir

### Passo 2 - Identificar Historia

Pergunte ao usuario qual historia criar, ou identifique a proxima historia nao implementada do sprint plan.

### Passo 3 - Construir Historia

Usando o template em `./template.md`:

1. Preencha a declaracao da historia (Como/Quero/Para que)
2. Extraia criterios de aceitacao dos epicos/PRD
3. Decomponha em tarefas e subtarefas ordenadas por dependencia
4. Adicione notas de desenvolvimento com referencias especificas a arquitetura
5. Inclua caminhos de arquivo e acoes especificas para cada tarefa
6. Use formato Given/When/Then para criterios de aceitacao testáveis

### Passo 4 - Validar e Salvar

1. Apresente a historia completa ao usuario
2. Valide que todos os criterios sao acionaveis
3. Salve em `{implementation_artifacts}/historia-{num_epico}-{num_historia}-{titulo-kebab}.md`
