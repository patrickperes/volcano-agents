---
name: va-revisao-casos-extremos
description: 'Identificar casos extremos e cenarios limite nao cobertos. Use quando o usuario disser "encontre casos extremos" ou "edge cases"'
---

# Revisao de Casos Extremos

**Objetivo:** Identificar cenarios limite, casos extremos e situacoes inesperadas.

## Categorias

1. **Limites de dados** - Strings vazias, nulls, listas enormes, unicode
2. **Concorrencia** - Race conditions, deadlocks, recursos compartilhados
3. **Estado** - Transicoes invalidas, estados inconsistentes
4. **Rede** - Timeout, desconexao, latencia alta
5. **Usuario** - Duplo clique, navegacao inesperada, input malicioso
6. **Tempo** - Fusos horarios, horario de verao, datas limites
7. **Recursos** - Disco cheio, memoria esgotada, limites de API

## Na Ativacao

1. Carregue o contexto (spec, historia, codigo)
2. Aplique cada categoria sistematicamente
3. Para cada caso extremo encontrado, documente: cenario, probabilidade, impacto, sugestao
