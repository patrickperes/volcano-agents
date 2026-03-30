# Passo 03 - Implementar

## Objetivo
Executar as tarefas da spec (ou a intencao direta do one-shot), escrevendo codigo e testes.

## Instrucoes

### 1. Protocolo de Implementacao

**Se veio do Passo 02 (planejado):**
- Carregue a spec de `{arquivoWip}`
- Execute as tarefas na ORDEM listada na spec
- Para cada tarefa:
  1. Implemente o codigo
  2. Escreva testes correspondentes
  3. Execute os testes
  4. Marque [x] na tarefa da spec
  5. Atualize a lista de arquivos modificados

**Se veio do Passo 01 (one-shot):**
- Implemente diretamente a intencao do usuario
- Escreva testes para o que foi implementado
- Documente o que foi feito

### 2. Regras de Implementacao

**Codigo:**
- Siga padroes e convencoes existentes do projeto (de project-context.md)
- Use tipos e interfaces existentes quando possiveis
- Nao crie abstracoes desnecessarias
- Nomeie variaveis e funcoes de forma descritiva
- Trate erros explicitamente (sem falhas silenciosas)

**Testes:**
- Escreva testes ANTES de marcar uma tarefa como completa
- Testes devem cobrir: caminho feliz + pelo menos 1 cenario de erro
- Use frameworks de teste ja configurados no projeto
- Testes devem ser deterministicos (sem dependencia de tempo, rede, etc.)

**Rastreamento:**
- Atualize o arquivo de spec conforme progride (se planejado)
- NAO prossiga para a proxima tarefa se testes estao falhando
- Se encontrar um bloqueio, documente e pergunte ao usuario

### 3. Verificacao Continua

Apos cada tarefa implementada:
- Execute suite de testes completa do projeto (nao apenas os novos)
- Se testes existentes quebraram, corrija antes de continuar
- Se nao conseguir corrigir, pare e informe o usuario

### 4. Finalizacao

Quando TODAS as tarefas estiverem [x]:
1. Execute suite de testes completa uma ultima vez
2. Verifique que todos os criterios de aceitacao estao atendidos
3. Atualize status da spec para `implementado`
4. Atualize `passosCompletados`
5. Prossiga para `./passo-04-revisar.md`
