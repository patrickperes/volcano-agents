# Checklist de Validacao de PRD

Use esta checklist para validar a completude e qualidade de um PRD.

## Estrutura e Completude

- [ ] Todas as 10 secoes obrigatorias estao presentes e preenchidas
- [ ] Nenhuma secao contem apenas placeholders ou comentarios HTML
- [ ] Frontmatter contem metadados corretos (projeto, autor, data)

## Secao 1 - Visao Geral

- [ ] Declaracao do problema e especifica e mensuravel (nao vaga)
- [ ] Proposta de valor articula diferenciacao clara
- [ ] Usuarios-alvo definidos com perfis especificos (nao "todos os usuarios")
- [ ] Pelo menos 2 perfis de usuario com necessidades distintas

## Secao 2 - Objetivos e Metricas

- [ ] Objetivos de negocio sao SMART (especificos, mensuraveis, atingiveis, relevantes, temporais)
- [ ] KPIs tem metas quantitativas (nao "melhorar X", mas "aumentar X em Y%")
- [ ] Cada objetivo tem pelo menos 1 KPI correspondente

## Secao 3 - Escopo

- [ ] Escopo MVP claramente delimitado (o que esta DENTRO e FORA)
- [ ] Itens fora do escopo documentados explicitamente
- [ ] Premissas listadas e verificaveis
- [ ] Restricoes sao concretas (nao "budget limitado", mas "R$X de orcamento")

## Secao 4 - Requisitos Funcionais

- [ ] Cada funcionalidade tem descricao, regras de negocio e criterios de aceitacao
- [ ] Criterios de aceitacao usam formato Dado/Quando/Entao
- [ ] Fluxos de usuario cobrem cenarios primarios e de excecao
- [ ] Nao ha funcionalidades orfas (sem fluxo de usuario associado)
- [ ] Prioridades definidas (Must-Have vs Nice-to-Have)

## Secao 5 - Requisitos Nao-Funcionais

- [ ] Performance tem metricas especificas (tempo de resposta, throughput)
- [ ] Seguranca aborda autenticacao, autorizacao e criptografia
- [ ] Escalabilidade define limites esperados
- [ ] Acessibilidade especifica nivel WCAG

## Secoes 6-8 - Design, Tecnica, Cronograma

- [ ] Principios de design articulados
- [ ] Integracoes externas listadas com contratos esperados
- [ ] Cronograma com marcos e datas
- [ ] Dependencias de cronograma documentadas

## Secao 9 - Riscos

- [ ] Pelo menos 5 riscos identificados
- [ ] Cada risco tem probabilidade, impacto E mitigacao
- [ ] Riscos cobrem categorias tecnica, mercado e recursos

## Consistencia Interna

- [ ] Nao ha contradicoes entre secoes
- [ ] Terminologia e consistente em todo o documento
- [ ] Requisitos funcionais alinham com fluxos de usuario
- [ ] Metricas de sucesso medem os objetivos declarados
- [ ] Escopo MVP contem apenas funcionalidades Must-Have
