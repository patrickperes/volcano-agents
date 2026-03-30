# Passo 03 - Escopo e Requisitos

## Objetivo
Definir o escopo do MVP, requisitos funcionais detalhados e fluxos de usuario para as secoes 3 e 4 do PRD.

## Instrucoes

### 1. Definicao de Escopo

Trabalhe com o usuario para definir limites claros:

**Dentro do Escopo (MVP):**
- Liste funcionalidades incluidas na primeira entrega
- Para cada funcionalidade, esclareça: o que FAZ e o que NAO FAZ
- Priorize: Must-Have vs Nice-to-Have

**Fora do Escopo:**
- Itens explicitamente excluidos desta versao
- Funcionalidades para versoes futuras
- Integracoes adiadas

**Premissas:**
- O que estamos assumindo como verdade
- Dependencias externas assumidas

**Restricoes:**
- Tecnicas (plataformas, linguagens, infraestrutura)
- Negocio (prazo, orcamento, recursos)
- Regulatorias (compliance, privacidade)

### 2. Requisitos Funcionais

Para cada funcionalidade Must-Have, documente:

**Formato:**
```
### RF-[numero]: [Nome da Funcionalidade]
**Descricao:** [O que faz]
**Regras de negocio:**
- [Regra 1]
- [Regra 2]
**Criterios de aceitacao:**
- Dado [contexto], Quando [acao], Entao [resultado esperado]
**Prioridade:** Must-Have | Nice-to-Have
```

### 3. Fluxos de Usuario

Para cada fluxo principal, documente a sequencia:

```
Fluxo: [Nome]
1. Usuario [acao]
2. Sistema [resposta]
3. Usuario [acao]
...
Resultado: [estado final]
Excecoes: [o que pode dar errado e como tratar]
```

Priorize os 3-5 fluxos mais criticos.

### 4. Escrever no Arquivo de Saida

Anexe ao arquivo de saida:
- Secao 3: Escopo (3.1 Dentro, 3.2 Fora, 3.3 Premissas, 3.4 Restricoes)
- Secao 4: Requisitos Funcionais (4.1 Funcionalidades, 4.2 Fluxos)

### 5. Menu

```
Secoes 3 e 4 redigidas. O que gostaria de fazer?
[C] Continuar - Prosseguir para requisitos nao-funcionais e design
[E] Editar - Modificar escopo ou requisitos
[A] Adicionar - Adicionar mais requisitos funcionais
[R] Revisar - Ver o documento ate agora
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` e prossiga para `./passo-04-escopo-mvp.md`.
