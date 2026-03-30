---
name: va-fragmentar-doc
description: 'Fragmentar documentos grandes em arquivos menores para melhor consumo por LLMs. Use quando o usuario disser "fragmentar documento" ou "dividir documento"'
---

# Fragmentar Documento

**Objetivo:** Dividir documentos grandes em fragmentos menores otimizados para consumo por LLMs.

## Estrategias de Fragmentacao

1. **Por secao** - Cada header H2 vira um arquivo
2. **Por tamanho** - Fragmentos de ~1000-1500 tokens
3. **Por topico** - Agrupamento semantico

## Na Ativacao

1. Carregue o documento a fragmentar
2. Analise a estrutura e sugira estrategia
3. Crie um index.md com links para todos os fragmentos
4. Salve os fragmentos no mesmo diretorio do original
