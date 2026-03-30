# Workflow de Desenvolvimento de Historia

**Objetivo:** Implementar uma historia completa com testes, seguindo a sequencia de tarefas/subtarefas.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Carregar Historia
- Identifique a historia a implementar (proxima ou especificada)
- Carregue o arquivo de historia completo
- Leia TODAS as tarefas e subtarefas antes de comecar

### Passo 2 - Implementar em Ordem
Para cada tarefa na sequencia:
1. Implemente o codigo
2. Escreva testes unitarios
3. Execute todos os testes
4. Marque [x] apenas quando testes passam
5. Atualize Lista de Arquivos no arquivo de historia

### Passo 3 - Finalizacao
- Execute suite completa de testes
- Documente no Registro do Agente Dev
- Atualize status da historia para "concluida"
