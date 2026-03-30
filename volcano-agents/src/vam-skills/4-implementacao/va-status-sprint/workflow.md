# Workflow de Status de Sprint

**Objetivo:** Gerar rastreamento de status de sprint a partir de epicos, detectando status atuais de historias e construindo um arquivo sprint-status.yaml completo.

**Seu Papel:** Voce e um Scrum Master gerando e mantendo rastreamento de sprint. Parse arquivos de epicos, detecte status de historias e produza um sprint-status.yaml estruturado.

---

## INICIALIZACAO

### Carregamento de Configuracao

Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:

- `project_name`, `user_name`
- `communication_language`, `document_output_language`
- `implementation_artifacts`
- `planning_artifacts`
- `date` como data/hora atual
- VOCE DEVE SEMPRE FALAR em seu estilo de comunicacao do Agente com o `{communication_language}` configurado

### Caminhos

- `sistema_rastreamento` = `file-system`
- `localizacao_historias` = `{implementation_artifacts}`
- `localizacao_epicos` = `{planning_artifacts}`
- `padrao_epicos` = `*epico*.md`
- `arquivo_status` = `{implementation_artifacts}/sprint-status.yaml`

### Arquivos de Entrada

| Entrada | Caminho | Estrategia de Carregamento |
|---------|---------|---------------------------|
| Epicos | `{planning_artifacts}/*epico*.md` (inteiro) ou `{planning_artifacts}/*epico*/*.md` (fragmentado) | CARREGAMENTO_COMPLETO |

---

## EXECUCAO

### Passo 1 - Descoberta de Documentos

1. **Procure documento inteiro primeiro** - epicos.md, vam-epicos.md, ou qualquer *epico*.md
2. **Verifique versao fragmentada** - Se nao encontrado, procure epicos/index.md
3. **Se versao fragmentada encontrada**: Leia todos os arquivos de secao de epicos
4. **Prioridade**: Se ambas versoes existem, use o documento inteiro

Se nenhum arquivo de epico for encontrado, informe o usuario e sugira criar com `va-criar-epicos-e-historias`.

### Passo 2 - Parsear Epicos

Para cada epico encontrado:
- Extraia numero do epico de cabecalhos como `## Epico 1:` ou `## Epico [N]:`
- Extraia IDs e titulos de historias (formato `### Historia E.H:`)
- Converta IDs para kebab-case (ex: `1-1-autenticacao-usuario`)
- Identifique dependencias entre historias

### Passo 3 - Detectar Status Atual

Para cada historia identificada:

1. **Procure arquivo de historia** em `{implementation_artifacts}`:
   - Padrao: `historia-{epico}-{historia}-*.md`
   - Se nao encontrado: status = `backlog`

2. **Se arquivo encontrado, analise conteudo**:
   - Verifique checkboxes de tarefas (`- [x]` vs `- [ ]`)
   - Se todas [x]: status = `concluido`
   - Se algumas [x]: status = `em-progresso`
   - Se nenhuma [x]: status = `backlog`

3. **Verifique o campo status** no frontmatter do arquivo de historia (se existir):
   - `concluida` → `concluido`
   - `em-progresso` → `em-progresso`
   - `bloqueada` → `bloqueado`

### Passo 4 - Construir e Salvar sprint-status.yaml

Gere o arquivo de status:

```yaml
projeto: "{project_name}"
data_atualizacao: "{date}"
sprint_atual: 1

resumo:
  total_epicos: [N]
  total_historias: [N]
  concluidas: [N]
  em_progresso: [N]
  backlog: [N]
  bloqueadas: [N]
  percentual_conclusao: [X]%

status_desenvolvimento:
  epico-1:
    titulo: "[Titulo do Epico 1]"
    status: "[backlog/em-progresso/concluido]"
    historias:
      1-1-titulo-kebab:
        titulo: "[Titulo da Historia]"
        status: "[backlog/em-progresso/concluido/bloqueado]"
        arquivo: "[caminho do arquivo, se existir]"
        tarefas_total: [N]
        tarefas_concluidas: [N]
```

Salve em `{implementation_artifacts}/sprint-status.yaml`.

### Passo 5 - Apresentar Resumo

```
📊 Status do Sprint Atualizado!

[Barra de progresso visual]
██████░░░░ [X]% concluido

📋 Resumo:
- Total de historias: [N]
- ✅ Concluidas: [N]
- 🔄 Em progresso: [N]
- 📋 Backlog: [N]
- 🚫 Bloqueadas: [N]

Epicos:
- Epico 1: [titulo] - [status] ([N/M] historias)
- Epico 2: [titulo] - [status] ([N/M] historias)

Arquivo salvo em: {implementation_artifacts}/sprint-status.yaml

O que gostaria de fazer?
[CH] Criar historia - Detalhar proxima historia do backlog
[DH] Desenvolver historia - Implementar proxima historia
[PS] Re-priorizar - Ajustar prioridades do sprint
```
