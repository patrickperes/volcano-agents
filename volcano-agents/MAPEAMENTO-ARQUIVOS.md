# Mapeamento de Arquivos: BMAD-METHOD -> VA (Volcano Agents)

Este documento mapeia cada arquivo/diretorio do BMAD-METHOD para seu equivalente no VA, facilitando comparacao manual para atualizacoes futuras.

## Convencoes de Nomenclatura

| BMAD | VA |
|------|-----|
| `bmad-` prefix | `va-` prefix |
| `//BMAD-` commands | `//VA-` commands |
| `_bmad/` config dir | `_va/` config dir |
| `_bmad-output/` output | `_va-output/` output |
| `bmm/` (BMAD Method Module) | `vam/` (VA Method) |

## Agentes

| BMAD Agent | VA Agente | Nome BMAD | Nome VA |
|------------|-----------|-----------|---------|
| bmad-analyst | va-agente-analista | Mary | Maria |
| bmad-pm | va-agente-gp | John | Joao |
| bmad-architect | va-agente-arquiteto | Winston | Vicente |
| bmad-sm | va-agente-sm | Bob | Roberto |
| bmad-dev | va-agente-dev | Amelia | Amanda |
| bmad-qa | va-agente-qa | Quinn | Queiroz |
| bmad-technical-writer | va-agente-redator-tecnico | Paige | Patricia |
| bmad-ux-designer | va-agente-designer-ux | Sally | Sandra |
| bmad-flash-dev | va-agente-dev-rapido | Barry | Bruno |

## Core Skills

| BMAD Skill | VA Skill |
|-----------|----------|
| bmad-help | va-ajuda |
| bmad-brainstorming | va-brainstorming |
| bmad-party-mode | va-modo-festa |
| bmad-distillator | va-destilador |
| bmad-editorial-review-prose | va-revisao-editorial-prosa |
| bmad-editorial-review-structure | va-revisao-editorial-estrutura |
| bmad-review-adversarial-general | va-revisao-adversaria |
| bmad-review-edge-case-hunter | va-revisao-casos-extremos |
| bmad-shard-doc | va-fragmentar-doc |
| bmad-index-docs | va-indexar-docs |
| bmad-advanced-elicitation | va-elicitacao-avancada |

## VAM Skills (Workflows)

### Fase 1 - Analise

| BMAD Skill | VA Skill |
|-----------|----------|
| bmad-product-brief | va-resumo-produto |
| bmad-prfaq | va-prfaq |
| bmad-document-project | va-documentar-projeto |

### Fase 2 - Planejamento

| BMAD Skill | VA Skill |
|-----------|----------|
| bmad-create-prd | va-criar-prd |
| bmad-validate-prd | va-validar-prd |
| bmad-edit-prd | va-editar-prd |
| bmad-create-ux-design | va-criar-design-ux |

### Fase 3 - Solucao

| BMAD Skill | VA Skill |
|-----------|----------|
| bmad-create-architecture | va-criar-arquitetura |
| bmad-create-epics-and-stories | va-criar-epicos-e-historias |
| bmad-readiness-check | va-verificar-prontidao |
| bmad-generate-project-context | va-gerar-contexto-projeto |

### Fase 4 - Implementacao

| BMAD Skill | VA Skill |
|-----------|----------|
| bmad-sprint-planning | va-planejamento-sprint |
| bmad-sprint-status | va-status-sprint |
| bmad-create-story | va-criar-historia |
| bmad-dev-story | va-dev-historia |
| bmad-flash-dev | va-dev-rapido |
| bmad-code-review | va-revisao-codigo |
| bmad-course-correct | va-corrigir-rumo |
| bmad-retrospective | va-retrospectiva |
| bmad-qa-generate-e2e-tests | va-qa-gerar-testes-e2e |

## Estrutura de Diretorios

```
BMAD                                    VA
----                                    --
src/core-skills/                   ->   src/core-skills/
src/bmm-skills/1-discovery/        ->   src/vam-skills/1-analise/
src/bmm-skills/2-planning/         ->   src/vam-skills/2-planejamento/
src/bmm-skills/3-solution/         ->   src/vam-skills/3-solucao/
src/bmm-skills/4-implementation/   ->   src/vam-skills/4-implementacao/
```

## Templates

| BMAD Template | VA Template |
|--------------|-------------|
| prd-template.md | prd-template.md (traduzido) |
| architecture-decision-template.md | template-decisao-arquitetura.md |
| story-template.md | template.md (historia) |
