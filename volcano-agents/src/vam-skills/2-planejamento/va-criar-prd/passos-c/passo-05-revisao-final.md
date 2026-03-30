# Passo 05 - Riscos, Apendices e Revisao Final

## Objetivo
Completar as secoes finais do PRD (riscos e apendices), realizar uma revisao completa de consistencia e salvar o documento final.

## Instrucoes

### 1. Riscos e Mitigacoes

Conduza uma sessao de identificacao de riscos com o usuario:

Para cada risco identificado, documente:

| Risco | Probabilidade | Impacto | Mitigacao |
|-------|--------------|---------|-----------|
| [Descricao] | Baixa/Media/Alta | Baixo/Medio/Alto | [Estrategia de mitigacao] |

**Categorias para explorar:**
- Riscos tecnicos (complexidade, dependencias, escalabilidade)
- Riscos de mercado (timing, competicao, adocao)
- Riscos de recursos (equipe, orcamento, prazo)
- Riscos de integracao (APIs externas, sistemas legados)
- Riscos regulatorios (compliance, privacidade)

### 2. Apendices

- Glossario de termos especificos do dominio
- Referencias a documentos externos
- Links para pesquisas ou dados citados

### 3. Escrever Secoes Finais

Anexe ao arquivo de saida:
- Secao 9: Riscos e Mitigacoes
- Secao 10: Apendices

### 4. Revisao de Consistencia

Execute a checklist de validacao (carregue `../dados/checklist-validacao-prd.md`):

**Verificacoes criticas:**
- [ ] Todas as secoes obrigatorias estao preenchidas (sem placeholders)
- [ ] Problema, proposta de valor e usuarios-alvo estao alinhados
- [ ] Requisitos funcionais cobrem todos os fluxos de usuario
- [ ] Criterios de aceitacao sao testaveis (formato Dado/Quando/Entao)
- [ ] Escopo MVP esta claramente delimitado
- [ ] Nao ha contradicoes internas entre secoes
- [ ] Metricas de sucesso sao mensuraveis
- [ ] Riscos tem mitigacoes correspondentes

Se encontrar problemas, apresente ao usuario e corrija antes de salvar.

### 5. Salvar Documento Final

1. Escreva o documento final completo em `{outputFile}`
2. Atualize o frontmatter com todos os passos completados
3. Apresente um resumo executivo ao usuario

### 6. Proximo Passo

```
✅ PRD Completo!

Resumo:
- [X] Visao Geral e Usuarios-Alvo
- [X] Objetivos e Metricas
- [X] Escopo e Requisitos Funcionais
- [X] Requisitos Nao-Funcionais e Design
- [X] Riscos e Apendices

Documento salvo em: {outputFile}

Proximos passos recomendados:
[VP] Validar PRD - Executar validacao formal com va-validar-prd
[CU] Criar Design UX - Prosseguir com va-criar-design-ux
[CA] Criar Arquitetura - Prosseguir com va-criar-arquitetura
```

**PARE e AGUARDE input do usuario.**
