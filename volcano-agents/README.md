# VA - Volcano Agents

**Metodo Volcano para Desenvolvimento Agil Orientado por IA**

Framework proprietario de agentes IA para desenvolvimento de software estruturado, baseado em personas especializadas que guiam todo o ciclo de vida do projeto - da ideacao a implementacao.

## O que e o VA?

O VA (Volcano Agents) e um framework de desenvolvimento agil orientado por IA que transforma assistentes de IA em uma equipe estruturada de especialistas. Em vez de interacoes ad-hoc com IA, o VA fornece:

- **Agentes com papeis definidos** - Analista, Gerente de Produto, Arquiteto, Scrum Master, Desenvolvedor, QA e mais
- **Workflows estruturados** - Processos passo-a-passo para cada fase do desenvolvimento
- **Templates padronizados** - PRD, arquitetura, historias de usuario, etc.
- **Modo Festa** - Discussoes colaborativas entre multiplos agentes
- **Fluxo Rapido** - Para tarefas menores que nao precisam do ciclo completo

## Ciclo de Desenvolvimento em 4 Fases

```
Fase 1: ANALISE        -> Fase 2: PLANEJAMENTO    -> Fase 3: SOLUCAO         -> Fase 4: IMPLEMENTACAO
(Analista, Redator)       (GP, Designer UX)          (Arquiteto)               (SM, Dev, QA)
```

### Fase 1 - Analise
- Brainstorming e pesquisa
- Resumo do produto
- PRFAQ (Working Backwards)
- Documentacao de projeto existente

### Fase 2 - Planejamento
- Criacao do PRD (Documento de Requisitos)
- Design UX
- Validacao e edicao do PRD

### Fase 3 - Solucao
- Arquitetura tecnica
- Epicos e historias de usuario
- Verificacao de prontidao para implementacao

### Fase 4 - Implementacao
- Planejamento de sprint
- Criacao de historias detalhadas
- Desenvolvimento orientado por historias
- Testes E2E
- Revisao de codigo
- Retrospectiva

## Inicio Rapido

```bash
# Instalar no seu projeto
# (copie a pasta volcano-agents para seu projeto)
cp -r volcano-agents/_va seu-projeto/_va
```

Depois, no seu IDE com suporte a agentes IA (Claude Code, Cursor, etc.):

```
//VA-ajuda              # Ver o que fazer a seguir
//VA-agente-analista    # Iniciar com a analista Maria
//VA-agente-gp          # Falar com o GP Joao
//VA-agente-arquiteto   # Consultar o arquiteto Vicente
//VA-agente-sm          # Scrum Master Roberto
//VA-agente-dev         # Desenvolvedora Amanda
//VA-agente-qa          # QA Queiroz
//VA-modo-festa         # Discussao em grupo
//VA-dev-rapido         # Fluxo rapido (sem ciclo completo)
```

## Agentes Disponiveis

| Comando | Nome | Papel |
|---------|------|-------|
| `//VA-agente-analista` | Maria | Analista de negocios estrategica |
| `//VA-agente-redator-tecnico` | Patricia | Especialista em documentacao tecnica |
| `//VA-agente-gp` | Joao | Gerente de Produto |
| `//VA-agente-designer-ux` | Sandra | Designer de Experiencia do Usuario |
| `//VA-agente-arquiteto` | Vicente | Arquiteto de sistemas |
| `//VA-agente-sm` | Roberto | Scrum Master |
| `//VA-agente-dev` | Amanda | Desenvolvedora senior |
| `//VA-agente-qa` | Queiroz | Engenheiro de QA |
| `//VA-agente-dev-rapido` | Bruno | Desenvolvedor full-stack rapido |

## Estrutura de Diretorios

```
_va/                              # Diretorio de instalacao no projeto
  vam/                            # VA Method config
    config.yaml                   # Configuracao central

src/
  core-skills/                    # Skills fundamentais (qualquer fase)
    va-ajuda/                     # Sistema de ajuda
    va-brainstorming/             # Sessoes de brainstorming
    va-modo-festa/                # Discussao multi-agente
    va-destilador/                # Compressao de documentos
    ...
  vam-skills/                     # Skills do VA Method
    1-analise/                    # Fase 1
    2-planejamento/               # Fase 2
    3-solucao/                    # Fase 3
    4-implementacao/              # Fase 4
```

## Documentacao

- [Guia de Inicio Rapido](docs/guia-inicio-rapido.md)
- [Guia de Personalizacao](docs/guia-personalizacao.md)
- [Mapeamento BMAD -> VA](MAPEAMENTO-ARQUIVOS.md)

## Rastreamento de Versao

Este projeto foi baseado no BMAD-METHOD. Para verificar atualizacoes:
- Consulte [CHANGELOG-BMAD-REF.md](CHANGELOG-BMAD-REF.md) para a versao base
- Consulte [MAPEAMENTO-ARQUIVOS.md](MAPEAMENTO-ARQUIVOS.md) para correspondencia de arquivos

## Licenca

Proprietario - Uso interno apenas.
