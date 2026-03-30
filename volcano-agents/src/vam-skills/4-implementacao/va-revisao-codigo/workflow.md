# Workflow de Revisao de Codigo

**Objetivo:** Conduzir revisao de codigo abrangente em multiplas facetas de qualidade.

## INICIALIZACAO

Carregue a configuracao de `{project-root}/_va/vam/config.yaml`.

## EXECUCAO

### Facetas de Revisao

1. **Corretude** - O codigo faz o que deveria?
2. **Seguranca** - Ha vulnerabilidades?
3. **Performance** - Ha gargalos obvios?
4. **Manutencao** - O codigo e legivel e mantenivel?
5. **Testes** - Cobertura adequada?
6. **Arquitetura** - Segue padroes estabelecidos?
7. **Convencoes** - Segue padroes de codigo do projeto?

### Formato de Saida

Para cada achado:
- Arquivo e linha
- Severidade: Critico / Importante / Sugestao
- Descricao do problema
- Sugestao de correcao
