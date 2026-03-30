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

- **Design de Micro-arquivo**: Cada passo e autocontido e seguido exatamente
- **Carregamento Just-In-Time**: So carregue o arquivo de passo atual
- **Cumprimento Sequencial**: Complete passos em ordem, sem pular
- **Rastreamento de Estado**: Persista progresso via frontmatter de spec e variaveis em memoria
- **Construcao Append-Only**: Construa artefatos incrementalmente

### Regras Criticas (SEM EXCECOES)

- **NUNCA** carregue multiplos arquivos de passos simultaneamente
- **SEMPRE** leia o arquivo de passo inteiro antes da execucao
- **NUNCA** pule passos ou otimize a sequencia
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

### 3. Execucao do Fluxo

#### Passo 1 - Esclarecer e Rotear
- Entenda a intencao do usuario
- Determine se e uma mudanca simples (one-shot) ou precisa de planejamento
- Se one-shot: va direto para implementacao
- Se complexo: crie uma spec primeiro

#### Passo 2 - Planejar (se necessario)
- Escreva a spec com tarefas, caminhos de arquivo e CAs
- Valide com o usuario
- Marque como "pronta para desenvolvimento"

#### Passo 3 - Implementar
- Execute as tarefas na ordem
- Escreva testes para cada tarefa
- Atualize o arquivo de spec com progresso

#### Passo 4 - Revisar e Apresentar
- Verifique todos os CAs atendidos
- Execute testes finais
- Apresente resultado ao usuario
