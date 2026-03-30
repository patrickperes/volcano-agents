# Passo 02 - Decisoes de Alto Nivel

## Objetivo
Tomar e documentar as decisoes arquiteturais de alto nivel: padrao arquitetural, stack tecnologico, estrategia de hospedagem e estrutura do projeto.

## Instrucoes

### 1. Padrao Arquitetural

Discuta com o usuario e decida entre:

| Padrao | Quando Usar | Trade-offs |
|--------|------------|------------|
| Monolito | MVP, equipe pequena, escopo definido | Simples mas menos escalavel |
| Monolito Modular | Crescimento planejado, separacao de dominios | Boa evolucao, requer disciplina |
| Microservicos | Escala independente, equipes multiplas | Complexidade operacional alta |
| Serverless | Eventos, cargas variaveis, custo otimizado | Vendor lock-in, cold starts |
| Hibrido | Necessidades mistas | Flexivel mas mais complexo |

Apresente recomendacao fundamentada e confirme com o usuario.

### 2. Stack Tecnologico

Para cada camada, discuta opcoes e tome decisao:

**Frontend:**
- Framework (React, Vue, Angular, Svelte, etc.)
- Linguagem (TypeScript, JavaScript)
- Estilizacao (CSS Modules, Tailwind, styled-components)
- State management (se aplicavel)

**Backend:**
- Linguagem e runtime (Node.js, Python, Go, Java, etc.)
- Framework (Express, FastAPI, Gin, Spring Boot, etc.)
- Pattern de API (REST, GraphQL, gRPC)

**Banco de Dados:**
- Tipo (relacional, documento, chave-valor, grafo)
- Tecnologia especifica (PostgreSQL, MongoDB, Redis, etc.)
- ORM/Query builder (se aplicavel)

**Infraestrutura:**
- Cloud provider (AWS, GCP, Azure, nenhum)
- Containerizacao (Docker, sem container)
- Orquestracao (Kubernetes, ECS, sem orquestracao)

Para CADA decisao, documente:
- **Decisao:** O que foi escolhido
- **Justificativa:** Por que essa escolha
- **Alternativas consideradas:** O que foi descartado e por que
- **Trade-offs aceitos:** O que estamos abrindo mao

### 3. Estrategia de Hospedagem e Deploy

- Ambiente de desenvolvimento (local, cloud dev)
- Ambientes (dev, staging, producao)
- Estrategia de deploy (CI/CD, manual)
- Dominio e DNS

### 4. Estrutura do Projeto

Proponha uma estrutura de diretorios de alto nivel baseada nas decisoes tomadas.

### 5. Anexar ao Documento

Anexe ao arquivo de saida a secao de Decisoes de Alto Nivel com todas as decisoes documentadas.

### 6. Menu

```
Decisoes de alto nivel documentadas. O que gostaria de fazer?
[C] Continuar - Prosseguir para design detalhado do sistema
[E] Editar - Modificar alguma decisao
[R] Revisar - Ver o documento ate agora
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` e prossiga para `./passo-03-design-sistema.md`.
