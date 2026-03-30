# Passo 02 - Definicao de Problema e Visao

## Objetivo
Transformar as descobertas do passo anterior em declaracoes formais de problema, proposta de valor e definicao de usuarios-alvo para as secoes 1 e 2 do PRD.

## Instrucoes

### 1. Declaracao do Problema

Usando as descobertas do Passo 01, proponha uma declaracao de problema estruturada:

**Formato recomendado:**
> [Usuarios-alvo] enfrentam [problema] quando [contexto]. Isso resulta em [consequencia negativa]. Atualmente, eles [solucao paliativa existente], que e inadequada porque [limitacoes].

Apresente sua proposta ao usuario e refine iterativamente ate aprovacao.

### 2. Proposta de Valor

Proponha a proposta de valor unico do produto:

**Formato recomendado:**
> Para [usuarios-alvo] que [necessidade], [nome do produto] e um(a) [categoria] que [beneficio principal]. Diferente de [alternativas], nosso produto [diferenciador unico].

Apresente e refine com o usuario.

### 3. Usuarios-Alvo

Defina os perfis de usuario com o usuario:

Para cada perfil:
- **Nome do perfil** (ex: "Gerente de Operacoes")
- **Caracteristicas demograficas/profissionais**
- **Necessidades primarias** (o que precisa resolver)
- **Dores atuais** (o que frustra hoje)
- **Nivel tecnico**
- **Frequencia de uso esperada**

### 4. Objetivos de Negocio e Metricas

Defina com o usuario:
- 2-4 objetivos de negocio mensuraveis
- KPIs correspondentes para cada objetivo
- Metas quantitativas quando possivel (ex: "reduzir tempo de X em 30%")

### 5. Escrever no Arquivo de Saida

Anexe ao arquivo de saida `{outputFile}` as secoes:
- Secao 1: Visao Geral do Produto (1.1 Problema, 1.2 Proposta de Valor, 1.3 Usuarios-Alvo)
- Secao 2: Objetivos e Metricas de Sucesso (2.1 Objetivos, 2.2 KPIs)

### 6. Menu

```
Secoes 1 e 2 redigidas. O que gostaria de fazer?
[C] Continuar - Prosseguir para definicao de escopo e requisitos
[E] Editar - Modificar algo nas secoes 1 ou 2
[R] Revisar - Ver o documento ate agora
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` e prossiga para `./passo-03-requisitos.md`.
