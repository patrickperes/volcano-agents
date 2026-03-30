---
main_config: '{project-root}/_va/vam/config.yaml'
---

# Workflow de Desenvolvimento Rapido

**Objetivo:** Transformar a intencao do usuario em um artefato consolidado e revisavel.

**CRITICO:** Se um passo diz "leia e siga o passo-XX", voce le e segue o passo-XX. Sem excecoes.

## PADRAO PRONTO PARA DESENVOLVIMENTO

Uma especificacao e "Pronta para Desenvolvimento" quando:

- **Acionavel**: Cada tarefa tem um caminho de arquivo e acao especifica.
- **Logica**: Tarefas ordenadas por dependencia.
- **Testavel**: Todos os CAs usam Dado/Quando/Entao.
- **Completa**: Sem placeholders ou "a definir".

## PADRAO DE ESCOPO

Uma especificacao deve mirar em um **unico objetivo voltado ao usuario** dentro de **900-1600 tokens**:

- **Objetivo unico**: Uma funcionalidade coesa, mesmo que abrange multiplas camadas/arquivos.
- **900-1600 tokens**: Faixa otima para consumo por LLM. Abaixo de 900 arrisca ambiguidade; acima de 1600 arrisca perda de contexto em agentes de implementacao.
- **Nenhum limite e um portao.** Ambos sao propostas com override do usuario.

## ARQUITETURA DO WORKFLOW

Este usa **arquitetura de arquivo de passos** para execucao disciplinada:

### Sequencia de Passos

| Passo | Arquivo | Descricao |
|-------|---------|-----------|
| 01 | `./passos/passo-01-esclarecer.md` | Entender intencao e classificar complexidade |
| 02 | `./passos/passo-02-planejar.md` | Criar spec (se planejado, pular se one-shot) |
| 03 | `./passos/passo-03-implementar.md` | Executar tarefas, escrever codigo e testes |
| 04 | `./passos/passo-04-revisar.md` | Verificar qualidade e apresentar resultado |

### Regras Criticas (SEM EXCECOES)

- **NUNCA** carregue multiplos arquivos de passos simultaneamente
- **SEMPRE** leia o arquivo de passo inteiro antes da execucao
- **NUNCA** pule passos ou otimize a sequencia (exceto Passo 02 quando one-shot)
- **SEMPRE** siga as instrucoes exatas no arquivo de passo
- **SEMPRE** pare em checkpoints e aguarde input humano

## SEQUENCIA DE INICIALIZACAO

### 1. Carregamento de Configuracao

Carregue e leia a configuracao completa de `{main_config}` e resolva:

- `project_name`, `planning_artifacts`, `implementation_artifacts`, `user_name`
- `communication_language`, `document_output_language`, `user_skill_level`
- `date` como data/hora atual gerada pelo sistema
- `project_context` = `**/project-context.md` (carregue se existir)

VOCE DEVE SEMPRE FALAR em seu estilo de comunicacao do Agente com o `{communication_language}` configurado.

### 2. Caminhos

- `arquivoWip` = `{implementation_artifacts}/spec-wip.md`

### 3. Iniciar Sequencia de Passos

Leia e siga `./passos/passo-01-esclarecer.md`.
