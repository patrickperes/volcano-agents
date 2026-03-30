# Passo 05 - Documentacao Final e Revisao

## Objetivo
Compilar o documento final de arquitetura, validar consistencia com o PRD e salvar.

## Instrucoes

### 1. Revisao de Consistencia

Execute a checklist de validacao (carregue `../dados/checklist-arquitetura.md`):

**Alinhamento com PRD:**
- [ ] Cada requisito funcional do PRD tem suporte arquitetural correspondente
- [ ] Requisitos nao-funcionais (performance, seguranca, escalabilidade) estao cobertos
- [ ] Integracoes mencionadas no PRD estao refletidas na arquitetura
- [ ] Volume de usuarios/dados do PRD e compativel com as escolhas de infra

**Completude da Arquitetura:**
- [ ] Stack tecnologico completamente definido (frontend, backend, banco, infra)
- [ ] Modelo de dados cobre todas as entidades do dominio
- [ ] APIs e contratos de integracao documentados
- [ ] Decisoes transversais (auth, erros, cache, logging) definidas
- [ ] Estrutura de projeto/pastas definida

**Qualidade das Decisoes:**
- [ ] Cada decisao tem justificativa documentada
- [ ] Trade-offs estao explicitados
- [ ] Alternativas foram consideradas e descartadas com razao
- [ ] Nao ha contradicoes entre decisoes

Se encontrar problemas, apresente ao usuario e corrija antes de salvar.

### 2. Diagrama de Visao Geral

Produza um diagrama Mermaid consolidado mostrando a arquitetura completa em visao de alto nivel. Inclua:
- Todos os componentes principais
- Fluxos de dados criticos
- Sistemas externos
- Fronteiras de seguranca

### 3. ADRs (Architecture Decision Records)

Para as 3-5 decisoes mais impactantes, crie ADRs resumidos:

```
### ADR-[numero]: [Titulo]
**Status:** Aceita
**Contexto:** [Por que essa decisao foi necessaria]
**Decisao:** [O que decidimos]
**Consequencias:** [Positivas e negativas]
```

### 4. Compilar e Salvar

1. Compile o documento final integrando todas as secoes em `{planning_artifacts}/arquitetura.md`
2. Atualize o frontmatter com todos os passos completados
3. Apresente um resumo ao usuario

### 5. Proximo Passo

```
✅ Documento de Arquitetura Completo!

Secoes documentadas:
- [X] Contexto e Requisitos Tecnicos
- [X] Decisoes de Alto Nivel e Stack
- [X] Design do Sistema e Modelo de Dados
- [X] Decisoes Transversais
- [X] ADRs e Visao Geral

Documento salvo em: {planning_artifacts}/arquitetura.md

Proximos passos recomendados:
[CE] Criar Epicos e Historias - va-criar-epicos-e-historias
[VR] Verificar Prontidao - va-verificar-prontidao
[GC] Gerar Contexto do Projeto - va-gerar-contexto-projeto
```

**PARE e AGUARDE input do usuario.**
