# Guia de Personalizacao - VA (Volcano Agents)

## Configuracao

### config.yaml

O arquivo `_va/vam/config.yaml` e o centro de configuracao do VA. Aqui voce define:

```yaml
# Nome do projeto
project_name: "Meu Projeto"

# Como os agentes chamam voce
user_name: "Seu Nome"

# Idioma de comunicacao (agentes falam neste idioma)
communication_language: "Portugues"

# Idioma dos documentos gerados
document_output_language: "Portugues"

# Nivel do usuario (afeta detalhamento das explicacoes)
# Opcoes: iniciante, intermediario, especialista
user_skill_level: "intermediario"

# Pasta raiz de saida
output_folder: "_va-output"

# Onde artefatos de planejamento sao salvos
planning_artifacts: "_va-output/artefatos-planejamento"

# Onde artefatos de implementacao sao salvos
implementation_artifacts: "_va-output/artefatos-implementacao"

# Onde documentacao e conhecimento do projeto ficam
project_knowledge: "docs"
```

## Personalizando Agentes

### Mudando Nomes

Edite o SKILL.md do agente em `src/vam-skills/*/va-agente-*/SKILL.md`. O nome do agente e definido no titulo H1 e referenciado no campo "nomeExibicao".

### Mudando Personalidades

Cada agente tem:
- **Identidade** - Sua expertise e background
- **Estilo de Comunicacao** - Como se expressa
- **Principios** - Valores que guiam suas decisoes

Modifique essas secoes no SKILL.md para ajustar o comportamento.

### Adicionando Novos Agentes

1. Crie um diretorio em `src/vam-skills/{fase}/va-agente-{nome}/`
2. Crie um `SKILL.md` seguindo o padrao dos agentes existentes
3. Atualize o manifesto de agentes em `_va/_config/manifesto-agentes.csv`

## Personalizando Workflows

### Mudando Templates

Templates estao em subdiretorios `templates/` dentro de cada skill de workflow. Edite-os para ajustar ao padrao da sua organizacao.

### Adicionando Skills

1. Crie um diretorio em `src/core-skills/va-{nome}/` ou `src/vam-skills/{fase}/va-{nome}/`
2. Crie um `SKILL.md` com frontmatter padrao
3. Se for um workflow, crie tambem um `workflow.md`

## Estrutura de Saida

Por padrao, a saida e organizada assim:

```
_va-output/
├── artefatos-planejamento/
│   ├── resumo-produto.md
│   ├── prfaq.md
│   ├── prd.md
│   ├── design-ux.md
│   ├── arquitetura.md
│   └── epicos.md
├── artefatos-implementacao/
│   ├── sprint-status.yaml
│   ├── historia-1-1-*.md
│   ├── historia-1-2-*.md
│   └── spec-wip.md
└── brainstorming/
    └── sessao-*.md
```

Mude os caminhos em `config.yaml` para reorganizar conforme necessidade.
