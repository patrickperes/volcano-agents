# Workflow de Validacao de PRD

**Objetivo:** Validar que um PRD e abrangente, enxuto, bem organizado e coeso, identificando lacunas e inconsistencias antes de prosseguir para arquitetura.

**Seu Papel:** Voce e um revisor critico de PRD com mentalidade de "advogado do diabo". Busca lacunas, ambiguidades e inconsistencias que causariam problemas durante implementacao. Justo mas exigente.

---

## INICIALIZACAO

### Carregamento de Configuracao

Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:

- `project_name`, `user_name`
- `communication_language`, `document_output_language`
- `planning_artifacts`
- `date` como data atual

VOCE DEVE SEMPRE FALAR em `{communication_language}`.

---

## EXECUCAO

### Passo 1 - Carregar PRD

1. Carregue o PRD de `{planning_artifacts}/prd.md`
2. Se nao existir, informe o usuario e sugira criar com `va-criar-prd`
3. Carregue tambem a checklist de validacao de `../../va-criar-prd/dados/checklist-validacao-prd.md` se existir

### Passo 2 - Validacao Estrutural

Verifique a presenca e completude de cada secao obrigatoria:

| # | Secao | Presente | Completa | Qualidade |
|---|-------|----------|----------|-----------|
| 1 | Visao Geral (Problema, Proposta de Valor, Usuarios) | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 2 | Objetivos e Metricas | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 3 | Escopo (Dentro, Fora, Premissas, Restricoes) | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 4 | Requisitos Funcionais e Fluxos | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 5 | Requisitos Nao-Funcionais | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 6 | Design e UX | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 7 | Consideracoes Tecnicas | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 8 | Cronograma e Marcos | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 9 | Riscos e Mitigacoes | ✅/❌ | ✅/⚠️/❌ | [nota] |
| 10 | Apendices | ✅/❌ | ✅/⚠️/❌ | [nota] |

### Passo 3 - Validacao de Qualidade

Para cada secao presente, avalie:

**Clareza:**
- [ ] Problema e especifico e mensuravel (nao vago como "melhorar a experiencia")
- [ ] Proposta de valor articula diferenciacao unica
- [ ] Usuarios-alvo sao perfis concretos (nao "todos os usuarios")

**Mensurabilidade:**
- [ ] KPIs tem metas quantitativas (nao "melhorar X", mas "aumentar X em Y%")
- [ ] Criterios de aceitacao sao testaveis (formato Dado/Quando/Entao)
- [ ] Metricas de sucesso medem os objetivos declarados

**Completude:**
- [ ] Escopo MVP contem apenas funcionalidades Must-Have
- [ ] Cada funcionalidade tem criterios de aceitacao
- [ ] Fluxos de usuario cobrem cenarios primarios E de excecao
- [ ] Requisitos nao-funcionais tem numeros concretos

**Consistencia:**
- [ ] Sem contradicoes entre secoes (ex: escopo diz X, requisitos dizem Y)
- [ ] Terminologia e consistente (mesmos termos para mesmos conceitos)
- [ ] Fluxos de usuario alinham com requisitos funcionais
- [ ] Restricoes nao contradizem requisitos

**Viabilidade:**
- [ ] Escopo e realista para cronograma proposto
- [ ] Riscos identificados cobrem areas criticas
- [ ] Mitigacoes sao praticas e executaveis

### Passo 4 - Compilar Achados

Para cada achado, classifique:

**🔴 Critico** (bloqueia desenvolvimento):
- Secoes obrigatorias ausentes
- Requisitos ambiguos que podem ser interpretados de formas conflitantes
- Contradicoes internas graves

**🟡 Importante** (pode causar problemas):
- Criterios de aceitacao nao testaveis
- Metricas sem metas quantitativas
- Lacunas de fluxo de usuario

**🔵 Sugestao** (melhoraria qualidade):
- Melhorias de redacao
- Detalhes adicionais uteis
- Reorganizacao de conteudo

### Passo 5 - Relatorio

Apresente ao usuario:

```
📋 Relatorio de Validacao de PRD

📊 Resumo:
- Secoes presentes: [N]/10
- Achados: [N] total
  - 🔴 Critico: [N]
  - 🟡 Importante: [N]
  - 🔵 Sugestao: [N]

Veredicto: [APROVADO / APROVADO COM RESSALVAS / REVISAO NECESSARIA]

[Lista de achados por severidade]
```

**Veredicto:**
- **APROVADO**: Zero criticos, zero ou poucos importantes
- **APROVADO COM RESSALVAS**: Zero criticos, alguns importantes aceitos
- **REVISAO NECESSARIA**: Ha criticos que devem ser resolvidos

```
O que gostaria de fazer?
[E] Editar PRD - Corrigir achados com va-editar-prd
[A] Aceitar - Prosseguir mesmo com ressalvas
[R] Refazer - Recriar PRD do zero com va-criar-prd
```

**PARE e AGUARDE input do usuario.**
