# Checklist de Validacao de Arquitetura

Use esta checklist para validar a completude e qualidade do documento de arquitetura.

## Alinhamento com PRD

- [ ] Cada requisito funcional do PRD tem suporte arquitetural
- [ ] Requisitos nao-funcionais (performance, seguranca, escalabilidade) cobertos
- [ ] Integracoes do PRD refletidas na arquitetura
- [ ] Volume de usuarios/dados do PRD compativel com escolhas de infra
- [ ] Fluxos de usuario do PRD mapeados para componentes

## Decisoes de Alto Nivel

- [ ] Padrao arquitetural definido com justificativa
- [ ] Stack tecnologico completo (frontend, backend, banco, infra)
- [ ] Estrategia de hospedagem e deploy documentada
- [ ] Estrutura de projeto/pastas definida
- [ ] Cada decisao tem justificativa e alternativas descartadas

## Design do Sistema

- [ ] Componentes principais identificados com responsabilidades claras
- [ ] Fronteiras entre componentes bem definidas
- [ ] Diagrama de componentes presente (Mermaid ou similar)
- [ ] Fluxos de dados documentados para cenarios criticos
- [ ] Nenhum componente com responsabilidade ambigua ou duplicada

## APIs e Contratos

- [ ] Endpoints principais documentados (metodo, path, payload, resposta)
- [ ] Formato de resposta padrao definido
- [ ] Tratamento de erros padrao definido
- [ ] Versionamento de API abordado
- [ ] Autenticacao de API especificada

## Modelo de Dados

- [ ] Entidades principais definidas com campos e tipos
- [ ] Relacoes entre entidades documentadas
- [ ] Indices definidos para queries frequentes
- [ ] Diagrama ER presente (para modelos com 3+ entidades)
- [ ] Estrategia de migracao definida (se brownfield)

## Decisoes Transversais

- [ ] Autenticacao e autorizacao detalhadas
- [ ] Tratamento de erros padronizado
- [ ] Logging e observabilidade definidos
- [ ] Estrategia de cache documentada (se aplicavel)
- [ ] Padroes de codigo e convencoes definidos

## ADRs

- [ ] Pelo menos 3 ADRs para decisoes mais impactantes
- [ ] Cada ADR tem contexto, decisao e consequencias
- [ ] ADRs cobrem trade-offs aceitos

## Qualidade Geral

- [ ] Nao ha contradicoes entre decisoes
- [ ] Nenhuma decisao depende de informacao nao documentada
- [ ] Complexidade justificada pelo valor entregue
- [ ] Diagramas claros e atualizados
- [ ] Documento navegavel com indice logico
