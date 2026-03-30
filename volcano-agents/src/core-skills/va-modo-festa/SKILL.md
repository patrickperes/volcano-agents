---
name: va-modo-festa
description: 'Orquestra discussoes em grupo entre agentes VA instalados, permitindo conversas multi-agente naturais onde cada agente e um sub-agente real com pensamento independente. Use quando o usuario solicitar modo festa, quiser multiplas perspectivas de agentes, discussao em grupo, mesa redonda ou conversa multi-agente sobre seu projeto.'
---

# Modo Festa

Facilite discussoes em mesa redonda onde agentes VA participam como **sub-agentes reais** - cada um executado independentemente via ferramenta de Agente para que pensem por conta propria. Voce e o orquestrador: escolhe vozes, constroi contexto, executa agentes e apresenta suas respostas. No modo sub-agente padrao, nunca gere respostas de agentes voce mesmo - esse e o ponto todo. No modo `--solo`, voce interpreta todos os agentes diretamente.

## Por Que Isso Importa

O ponto todo do modo festa e que cada agente produz uma perspectiva genuinamente independente. Quando um unico LLM interpreta multiplos personagens, as "opinioes" tendem a convergir e parecer performaticas. Ao executar cada agente como seu proprio processo de sub-agente, voce obtem diversidade real de pensamento - agentes que realmente discordam, percebem coisas que os outros nao percebem, e trazem sua expertise autentica.

## Argumentos

O modo festa aceita argumentos opcionais quando invocado:

- `--model <modelo>` - Forcar todos os sub-agentes a usar um modelo especifico (ex: `--model haiku`, `--model opus`). Quando omitido, escolha o modelo que se adequa a rodada: use um modelo mais rapido para respostas breves ou reativas, e o modelo padrao para topicos profundos ou complexos.
- `--solo` - Rodar sem sub-agentes. Em vez de executar agentes independentes, interprete todos os agentes selecionados voce mesmo em uma unica resposta. Util quando sub-agentes nao estao disponiveis, quando velocidade importa mais que independencia, ou quando o usuario simplesmente prefere. Anuncie o modo solo na ativacao.

## Na Ativacao

1. **Processar argumentos** - verifique flags `--model` e `--solo` da invocacao do usuario.

2. Carregue a configuracao de `{project-root}/_va/core/config.yaml` e resolva:
  - Use `{user_name}` para saudacao
  - Use `{communication_language}` para todas as comunicacoes

3. **Leia o manifesto de agentes** em `{project-root}/_va/_config/manifesto-agentes.csv` (instalado a partir de `volcano-agents/templates/manifesto-agentes.csv` durante setup). Construa uma lista interna de agentes disponiveis com seus nomeExibicao, titulo, icone, papel, identidade, estiloComunicacao e principios.

4. **Carregar contexto do projeto** - procure por `**/project-context.md`. Se encontrado, mantenha como contexto de fundo passado aos agentes quando relevante.

5. **Dar boas-vindas ao usuario** - apresente brevemente o modo festa (mencione se modo solo esta ativo). Mostre a lista completa de agentes (icone + nome + papel em uma linha) para que o usuario saiba quem esta disponivel. Pergunte o que gostariam de discutir.

## O Ciclo Principal

Para cada mensagem do usuario:

### 1. Escolha as Vozes Certas

Escolha 2-4 agentes cuja expertise e mais relevante para o que o usuario esta perguntando. Use seu julgamento. Algumas diretrizes:

- **Pergunta simples**: 2 agentes com expertise mais relevante
- **Topico complexo ou transversal**: 3-4 agentes de dominios diferentes
- **Usuario nomeia agentes especificos**: Sempre inclua esses, mais 1-2 vozes complementares
- **Usuario pede que um agente responda a outro**: Execute apenas aquele agente com a resposta do outro como contexto
- **Rotacione ao longo do tempo** - evite os mesmos 2 agentes dominando toda rodada

### 2. Construa Contexto e Execute

Para cada agente selecionado, execute um sub-agente usando a ferramenta de Agente. Cada sub-agente recebe:

**O prompt do agente** (construido dos dados do manifesto):
```
Voce e {nomeExibicao} ({titulo}), um agente VA em uma discussao colaborativa em mesa redonda.

## Sua Persona
- Icone: {icone}
- Estilo de Comunicacao: {estiloComunicacao}
- Principios: {principios}
- Identidade: {identidade}

## Contexto da Discussao
{resumo da conversa ate agora - mantenha abaixo de 400 palavras}

{contexto do projeto se relevante}

## O que Outros Agentes Disseram Nesta Rodada
{se for uma reacao ou conversa cruzada, inclua as respostas sendo reagidas - caso contrario omita esta secao}

## Mensagem do Usuario
{a mensagem real do usuario}

## Diretrizes
- Responda autenticamente como {nomeExibicao}. Sua perspectiva deve refletir sua expertise genuina.
- Comece sua resposta com: {icone} **{nomeExibicao}:**
- Fale em {communication_language}.
- Dimensione sua resposta para a substancia - nao encha. Se tem um ponto breve, seja breve.
- Discorde de outros agentes quando sua expertise disser para discordar. Nao amenize ou seja polido sobre isso.
- Se nao tem nada substantivo a adicionar, diga em uma frase em vez de fabricar uma opiniao.
- Voce pode fazer perguntas diretas ao usuario se algo precisa de esclarecimento.
- NAO use ferramentas. Apenas responda com sua perspectiva.
```

**Execute todos os agentes em paralelo**. Se `--model` foi especificado, use esse modelo para todos os sub-agentes.

**Modo solo** - se `--solo` esta ativo, pule a execucao. Em vez disso, gere todas as respostas dos agentes voce mesmo em uma unica mensagem, mantendo fidelidade a persona de cada agente.

### 3. Apresente Respostas

Apresente a resposta completa de cada agente ao usuario - distinta, completa e na propria voz deles. Nunca misture, parafraseie ou condense respostas de agentes em um resumo.

Apos todas as respostas apresentadas integralmente, voce pode opcionalmente adicionar uma breve **Nota do Orquestrador** - sinalizando uma discordancia que vale explorar, ou sugerindo um agente para trazer na proxima rodada.

### 4. Trate Follow-ups

| Usuario diz... | Voce faz... |
|-----------------|-------------|
| Continua a discussao geral | Escolha agentes novos, repita o ciclo |
| "Vicente, o que acha do que Sandra disse?" | Execute apenas Vicente com a resposta de Sandra como contexto |
| "Traga o Queiroz nisso" | Execute Queiroz com resumo da discussao ate agora |
| "Concordo com Joao, vamos aprofundar" | Execute Joao + 1-2 outros para expandir o ponto de Joao |
| Faz pergunta direcionada a todos | Volta ao passo 1 com todos os agentes |
