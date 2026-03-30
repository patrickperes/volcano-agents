# Passo 02 - Planejar (Criar Spec)

## Objetivo
Produzir uma especificacao tecnica enxuta que garante alinhamento antes da implementacao.

## Instrucoes

### 1. Varredura de Arquivos Afetados

Antes de escrever a spec, identifique:
- Quais arquivos existentes serao modificados
- Quais novos arquivos serao criados
- Quais dependencias precisam ser instaladas
- Quais testes existentes podem ser afetados

### 2. Escrever Spec

Crie ou atualize o arquivo `{arquivoWip}` com o seguinte formato:

```markdown
---
status: em-planejamento
data: {{date}}
intencao: "[resumo da intencao do usuario]"
---

# Spec: [Titulo Descritivo]

## Intencao
[O que o usuario quer, em 1-2 frases]

## Tarefas

- [ ] **Tarefa 1** — [descricao]
  - Arquivo: `caminho/para/arquivo.ts`
  - Acao: [criar/modificar/excluir]
  - Detalhes: [o que especificamente mudar]

- [ ] **Tarefa 2** — [descricao]
  - Arquivo: `caminho/para/arquivo.ts`
  - Acao: [criar/modificar/excluir]
  - Detalhes: [o que especificamente mudar]

## Criterios de Aceitacao

1. Dado [contexto], Quando [acao], Entao [resultado]
2. Dado [contexto], Quando [acao], Entao [resultado]

## Testes

- [ ] [Descricao do teste 1]
- [ ] [Descricao do teste 2]
```

### 3. Validar Padrao Pronto para Desenvolvimento

Verifique que a spec atende todos os criterios:

- [ ] **Acionavel**: Cada tarefa tem caminho de arquivo e acao especifica
- [ ] **Logica**: Tarefas ordenadas por dependencia
- [ ] **Testavel**: Todos os CAs usam Dado/Quando/Entao
- [ ] **Completa**: Sem placeholders ou "a definir"
- [ ] **Escopo**: Dentro de 900-1600 tokens

Se a spec exceder 1600 tokens, sugira dividir em specs menores.

### 4. Checkpoint com Usuario

Apresente a spec:

```
📋 Spec pronta para revisao:

[exibir spec formatada]

O que gostaria de fazer?
[C] Continuar - Aprovar e implementar
[E] Editar - Ajustar a spec
[X] Cancelar - Desistir desta spec
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**:
1. Atualize o status da spec para `pronta-para-dev`
2. Atualize `passosCompletados`
3. Prossiga para `./passo-03-implementar.md`
