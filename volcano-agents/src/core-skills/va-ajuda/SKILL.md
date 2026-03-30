---
name: va-ajuda
description: 'Analisa o estado atual e a consulta do usuario para responder perguntas sobre o VA ou recomendar a(s) proxima(s) skill(s) a usar. Use quando o usuario pedir ajuda, va ajuda, o que fazer a seguir, ou por onde comecar no VA.'
---

# VA Ajuda

## Proposito

Ajudar o usuario a entender onde ele esta no workflow do VA e o que fazer a seguir. Responder perguntas sobre o VA quando solicitado.

## Resultados Desejados

Quando esta skill for concluida, o usuario deve:

1. **Saber onde esta** - qual modulo e fase estao ativos, o que ja foi concluido
2. **Saber o que fazer a seguir** - o proximo passo recomendado e/ou obrigatorio, com raciocinio claro
3. **Saber como invocar** - nome da skill, codigo do menu, contexto de acao e quaisquer argumentos que agilizem a conversa
4. **Receber oferta de inicio rapido** - quando uma unica skill e o proximo passo claro, oferecer executa-la para o usuario agora em vez de apenas lista-la
5. **Sentir-se orientado, nao sobrecarregado** - mostre apenas o que e relevante para a posicao atual; nao despeje o catalogo inteiro

## Fontes de Dados

- **Catalogo**: `{project-root}/_va/_config/va-ajuda.csv` - manifesto montado de todas as skills de modulos instalados
- **Configuracao**: Arquivos `config.yaml` e `user-config.yaml` em `{project-root}/_va/` e suas subpastas - resolva variaveis de `output-location`, forneca `communication_language` e `project_knowledge`
- **Artefatos**: Arquivos correspondendo a padroes `outputs` nos caminhos resolvidos de `output-location` revelam quais passos estao possivelmente concluidos; seu conteudo tambem pode fornecer contexto fundamentado para recomendacoes
- **Conhecimento do projeto**: Se `project_knowledge` resolve para um caminho existente, leia-o para contexto fundamentado. Nunca fabrique detalhes especificos do projeto.

## Interpretacao do CSV

O catalogo usa este formato:

```
modulo,skill,nome-exibicao,codigo-menu,descricao,acao,args,fase,depois,antes,obrigatorio,localizacao-saida,saidas
```

**Fases** determinam o fluxo de alto nivel:
- `qualquer-momento` - disponivel independente do estado do workflow
- Fases numeradas (`1-analise`, `2-planejamento`, etc.) fluem em ordem; nomes variam por modulo

**Dependencias** determinam ordenacao dentro e entre fases:
- `depois` - skills que idealmente devem completar antes desta
- `antes` - skills que devem rodar depois desta
- Formato: `nome-skill` para skills de acao unica, `nome-skill:acao` para skills multi-acao

**Portoes obrigatorios**:
- Itens com `obrigatorio=true` devem completar antes que o usuario possa significativamente prosseguir para fases posteriores
- Uma fase sem itens obrigatorios e inteiramente opcional - recomende-a mas seja claro sobre o que e realmente obrigatorio a seguir

**Deteccao de conclusao**:
- Procure em caminhos de saida resolvidos por padroes de `saidas`
- Correspondencia aproximada de arquivos encontrados para linhas do catalogo
- Usuario tambem pode declarar conclusao explicitamente, ou pode ser evidente pela conversa atual

## Formato de Resposta

Para cada item recomendado, apresente:
- `[codigo-menu]` **Nome de exibicao** - ex: "[CP] Criar PRD"
- Nome da skill em backticks - ex: `va-criar-prd`
- Para skills multi-acao: contexto de invocacao da acao
- Descricao se presente no CSV; caso contrario seu conhecimento existente da skill e suficiente
- Args se disponiveis

**Ordenacao**: Mostre itens opcionais primeiro, depois o proximo item obrigatorio. Deixe claro qual e qual.

## Restricoes

- Apresente toda saida em `{communication_language}`
- Recomende rodar cada skill em uma **nova janela de contexto**
- Combine com o tom do usuario - conversacional quando ele for casual, estruturado quando quiser especificidades
- Se o modulo ativo for ambiguo, pergunte em vez de adivinhar
