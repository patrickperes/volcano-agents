# Passo 01 - Esclarecer e Rotear

## Objetivo
Entender a intencao do usuario, classificar a complexidade e rotear para o fluxo apropriado (one-shot ou planejado).

## Instrucoes

### 1. Carregar Contexto

Carregue automaticamente (sem perguntar):
- `{project_context}` se existir (project-context.md)
- Estrutura de diretorios do projeto (listing de alto nivel)
- Arquivos de configuracao relevantes (package.json, tsconfig, etc.)

### 2. Entender a Intencao

Se o usuario nao foi explicito o suficiente, faca perguntas direcionadas:

- O que exatamente voce quer construir/mudar/corrigir?
- Ha algum comportamento especifico esperado?
- Existe alguma restricao ou preferencia de como deve ser feito?

**NAO perca tempo com perguntas desnecessarias.** Se a intencao esta clara, va direto.

### 3. Classificar Complexidade

Use estes criterios para classificar:

**ONE-SHOT** (va direto para implementacao - pule passo-02):
- Muda 1-3 arquivos
- Sem decisoes arquiteturais novas
- Comportamento esperado e claro
- Exemplos: corrigir bug, adicionar campo, ajustar estilo, refatorar funcao

**PLANEJADO** (precisa de spec primeiro):
- Muda 4+ arquivos
- Envolve decisoes de design
- Multiplas etapas dependentes
- Requer nova API, schema ou componente complexo
- Exemplos: nova feature, nova integracao, refatoracao ampla

### 4. Roteamento

**Se ONE-SHOT:**
```
⚡ Classificado como mudanca simples. Implementando direto.
```
Pule para `./passo-03-implementar.md` diretamente.

**Se PLANEJADO:**
```
📋 Isso precisa de um plano. Vou criar uma spec rapida primeiro.
```
Prossiga para `./passo-02-planejar.md`.

**Se AMBIGUO:**
Apresente ao usuario:
```
Posso tratar isso de duas formas:
[S] Simples - Implementar direto sem spec
[P] Planejado - Criar uma spec rapida primeiro para alinhar
```

**PARE e AGUARDE input do usuario (apenas se ambiguo).**

Atualize `passosCompletados` e prossiga para o passo correspondente.
