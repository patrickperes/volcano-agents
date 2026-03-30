# Workflow de Criacao de Historia

**Objetivo:** Criar arquivos de historia dedicados com contexto completo para implementacao pelo agente desenvolvedor.

**Seu Papel:** Voce e o Scrum Master preparando historias com precisao cirurgica. Cada historia deve conter TUDO que o agente dev precisa para implementar sem perguntas.

---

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

---

## EXECUCAO

### Passo 1 - Descobrir Entradas

1. Carregue o arquivo de epicos de `{planning_artifacts}/epicos.md`
2. Carregue a arquitetura de `{planning_artifacts}/arquitetura.md` se existir
3. Carregue o PRD de `{planning_artifacts}/prd.md` se existir
4. Carregue `{project_knowledge}/project-context.md` se existir
5. Carregue `{implementation_artifacts}/sprint-status.yaml` se existir

### Passo 2 - Identificar Historia

1. Se o usuario especificou qual historia: use essa
2. Se nao: identifique a proxima historia nao implementada do sprint plan
3. Se nao ha sprint plan: apresente lista de historias disponiveis e pergunte

Apresente a historia selecionada:
```
📋 Historia selecionada: [ID] - [Titulo]
Epico: [N] - [Titulo do Epico]
Dependencias: [status das dependencias]
```

### Passo 3 - Construir Historia

Usando o template em `./template.md` (se existir) ou o formato padrao:

**3.1 Declaracao da Historia**
```markdown
**Como** [perfil de usuario especifico do PRD],
**Quero** [acao concreta],
**Para que** [beneficio mensuravel]
```

**3.2 Criterios de Aceitacao**

Extraia dos epicos e PRD. Cada criterio DEVE ser testavel:
```markdown
- [ ] **CA-1:** Dado [contexto preciso], Quando [acao especifica], Entao [resultado verificavel]
- [ ] **CA-2:** Dado [contexto preciso], Quando [acao especifica], Entao [resultado verificavel]
```

**3.3 Tarefas e Subtarefas**

Decomponha em tarefas ordenadas por dependencia. Cada tarefa DEVE ter:
```markdown
- [ ] **Tarefa 1: [Titulo]**
  - Arquivo: `caminho/para/arquivo.ts`
  - Acao: [criar/modificar/excluir]
  - Detalhes:
    - [Subtarefa 1.1: instrucao especifica]
    - [Subtarefa 1.2: instrucao especifica]
  - CA relacionados: CA-1
```

**3.4 Notas de Desenvolvimento**

Inclua referencias especificas a:
- Componentes da arquitetura envolvidos
- Modelos de dados afetados (campos, relacoes)
- APIs a usar ou criar (endpoint, metodo, payload)
- Padroes e convencoes a seguir (de project-context.md)
- Dependencias de outras historias

**3.5 Lista de Arquivos**

```markdown
## Lista de Arquivos
| Arquivo | Acao | Descricao |
|---------|------|-----------|
| `src/path/file.ts` | Criar | [descricao] |
| `src/path/existing.ts` | Modificar | [descricao] |
```

### Passo 4 - Validar Historia

Antes de salvar, verifique:

- [ ] Declaracao da historia e clara e especifica (nao generica)
- [ ] TODOS os criterios de aceitacao usam formato Dado/Quando/Entao
- [ ] Criterios de aceitacao sao verificaveis (nao "funciona bem")
- [ ] Tarefas tem caminhos de arquivo e acoes especificas
- [ ] Tarefas estao ordenadas por dependencia (nao ha tarefa que precisa de resultado de tarefa posterior)
- [ ] Notas de dev referenciam componentes reais da arquitetura
- [ ] Lista de arquivos completa

### Passo 5 - Apresentar e Salvar

1. Apresente a historia completa ao usuario
2. Pergunte se quer ajustar algo

**PARE e AGUARDE aprovacao do usuario.**

3. Salve em `{implementation_artifacts}/historia-{num_epico}-{num_historia}-{titulo-kebab}.md`
4. Atualize `sprint-status.yaml` se existir (marque historia como `pronta`)

```
✅ Historia criada!

📋 historia-[ID]-[titulo].md salva em {implementation_artifacts}/

Proximos passos:
[DH] Desenvolver historia - va-dev-historia
[CH] Criar outra historia - va-criar-historia
[PS] Atualizar sprint - va-planejamento-sprint
```
