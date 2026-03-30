# Passo 04 - Revisar e Apresentar

## Objetivo
Verificar qualidade da implementacao, apresentar resultado ao usuario e documentar o que foi feito.

## Instrucoes

### 1. Checklist de Revisao

Execute uma auto-revisao rapida:

**Corretude:**
- [ ] Todos os criterios de aceitacao atendidos
- [ ] Testes passando 100% (novos e existentes)
- [ ] Sem regressoes introduzidas

**Qualidade:**
- [ ] Codigo segue convencoes do projeto
- [ ] Sem console.log/print de debug esquecidos
- [ ] Sem credenciais ou segredos hardcoded
- [ ] Nomes de variaveis e funcoes descritivos
- [ ] Tratamento de erros adequado

**Completude:**
- [ ] Todas as tarefas da spec marcadas [x] (se planejado)
- [ ] Testes cobrem caminho feliz e cenarios de erro
- [ ] Arquivos de tipo/interface atualizados (se TypeScript)

### 2. Apresentar ao Usuario

Formate o resultado para o usuario:

```
✅ Implementacao Concluida!

📦 O que foi feito:
- [Resumo do que foi implementado em 2-3 bullets]

📁 Arquivos modificados:
- `caminho/arquivo1.ts` — [o que mudou]
- `caminho/arquivo2.ts` — [o que mudou]

🧪 Testes:
- [X] Testes novos escritos e passando
- [X] Testes existentes continuam passando

📋 Criterios de Aceitacao:
- [X] CA1: [descricao]
- [X] CA2: [descricao]
```

### 3. Perguntar Proximo Passo

```
O que gostaria de fazer agora?
[T] Testar manualmente - Verificar o resultado voce mesmo
[RC] Revisao de codigo - Rodar revisao formal com va-revisao-codigo
[N] Nova tarefa - Iniciar outra implementacao
[F] Finalizar - Encerrar esta sessao
```

**PARE e AGUARDE input do usuario.**

### 4. Se o Usuario Encontrar Problemas

Se o usuario reportar que algo nao esta funcionando:
1. Entenda exatamente o problema
2. Volte ao Passo 03 para corrigir
3. Nao crie uma nova spec - corrija na mesma
