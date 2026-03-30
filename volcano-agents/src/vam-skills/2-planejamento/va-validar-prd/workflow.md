# Workflow de Validacao de PRD

**Objetivo:** Validar que um PRD e abrangente, enxuto, bem organizado e coeso.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Passo 1 - Carregar PRD
Carregue o PRD de `{planning_artifacts}/prd.md`.

### Passo 2 - Checklist de Validacao
Verifique cada item:
- [ ] Problema claramente definido
- [ ] Usuarios-alvo identificados com personas
- [ ] Objetivos de negocio mensuraveis
- [ ] Escopo MVP claramente delimitado
- [ ] Requisitos funcionais completos e sem ambiguidade
- [ ] Requisitos nao-funcionais abordados
- [ ] Criterios de aceitacao testaveis
- [ ] Riscos identificados com mitigacoes
- [ ] Sem contradicoes internas
- [ ] Fluxos de usuario documentados

### Passo 3 - Relatorio
Apresente achados organizados por severidade:
- Critico (bloqueia desenvolvimento)
- Importante (pode causar problemas)
- Sugestao (melhoraria qualidade)
