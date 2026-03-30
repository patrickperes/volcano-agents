# Passo 03 - Design Detalhado do Sistema

## Objetivo
Definir componentes do sistema, suas responsabilidades, fluxos de dados, APIs e modelo de dados.

## Instrucoes

### 1. Componentes do Sistema

Para cada componente principal, documente:

```
### Componente: [Nome]
**Responsabilidade:** [O que faz - uma frase]
**Tipo:** [Servico, Biblioteca, Worker, Gateway, etc.]
**Entrada:** [O que recebe]
**Saida:** [O que produz]
**Dependencias:** [De quem depende]
```

Construa iterativamente com o usuario. Para cada componente proposto:
- Pergunte se faz sentido
- Verifique se ha componentes faltando
- Confirme fronteiras de responsabilidade

### 2. Diagrama de Componentes

Produza um diagrama Mermaid mostrando os componentes e suas relacoes:

```mermaid
graph TD
    A[Frontend] --> B[API Gateway]
    B --> C[Servico de Auth]
    B --> D[Servico Principal]
    D --> E[(Banco de Dados)]
```

### 3. Fluxo de Dados

Documente os fluxos de dados principais:

Para cada fluxo critico (alinhado com os fluxos de usuario do PRD):

```
Fluxo: [Nome]
1. [Componente A] envia [dado] para [Componente B] via [protocolo]
2. [Componente B] processa e persiste em [Componente C]
3. [Componente C] retorna [resposta] para [Componente A]
```

### 4. Design de API

Para APIs internas e externas, defina:

**Contratos de API:**
- Endpoints principais (metodo, path, payload, resposta)
- Versionamento de API
- Formato de resposta padrao (envelope, paginacao)
- Tratamento de erros padrao (codigos, formato)

**Autenticacao de API:**
- Mecanismo (JWT, API Key, OAuth2)
- Fluxo de autenticacao

### 5. Modelo de Dados

Defina o modelo de dados principal:

Para cada entidade:
```
### Entidade: [Nome]
**Campos:**
- id: UUID (PK)
- campo_1: tipo (restricoes)
- campo_2: tipo (restricoes)
**Relacoes:**
- pertence_a: [Entidade X]
- tem_muitos: [Entidade Y]
**Indices:**
- [campo_1] (unico)
```

Produza diagrama ER quando aplicavel.

### 6. Anexar ao Documento

Anexe ao arquivo de saida as secoes de Design do Sistema.

### 7. Menu

```
Design do sistema documentado. O que gostaria de fazer?
[C] Continuar - Prosseguir para decisoes transversais
[E] Editar - Modificar componentes ou modelo de dados
[D] Diagrama - Gerar/refinar diagramas
[R] Revisar - Ver o documento ate agora
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` e prossiga para `./passo-04-transversais.md`.
