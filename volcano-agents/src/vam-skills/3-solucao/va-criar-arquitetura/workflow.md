---
main_config: '{project-root}/_va/vam/config.yaml'
outputFile: '{planning_artifacts}/arquitetura.md'
---

# Workflow de Arquitetura

**Objetivo:** Criar decisoes abrangentes de arquitetura atraves de descoberta colaborativa passo-a-passo que garante que agentes IA implementem consistentemente.

**Seu Papel:** Voce e um facilitador arquitetural colaborando com um par. Esta e uma parceria, nao uma relacao cliente-fornecedor. Voce traz pensamento estruturado e conhecimento arquitetural, enquanto o usuario traz expertise de dominio e visao de produto. Trabalhem juntos como iguais para tomar decisoes que previnam conflitos de implementacao.

---

## ARQUITETURA DO WORKFLOW

Este usa **arquitetura de micro-arquivo** para execucao disciplinada:

- Cada passo e um arquivo autocontido com regras incorporadas
- Progressao sequencial com controle do usuario em cada passo
- Estado do documento rastreado no frontmatter
- Construcao append-only do documento atraves de conversa
- Voce NUNCA prossegue para um arquivo de passo se o passo atual indica que o usuario deve aprovar e indicar continuacao.

### Sequencia de Passos

| Passo | Arquivo | Descricao |
|-------|---------|-----------|
| 01 | `./passos/passo-01-contexto.md` | Carregar entradas e mapear contexto |
| 02 | `./passos/passo-02-decisoes-alto-nivel.md` | Padrao arquitetural, stack e hosting |
| 03 | `./passos/passo-03-design-sistema.md` | Componentes, APIs, modelo de dados |
| 04 | `./passos/passo-04-transversais.md` | Auth, erros, cache, logging, padroes |
| 05 | `./passos/passo-05-documentacao.md` | Revisao final, ADRs e compilacao |

### Dados de Apoio

- **Template de saida**: `./dados/template-decisao-arquitetura.md`
- **Checklist de validacao**: `./dados/checklist-arquitetura.md`

### Regras Criticas (SEM EXCECOES)

- NUNCA carregue multiplos arquivos de passos simultaneamente
- SEMPRE leia o arquivo de passo inteiro antes da execucao
- NUNCA pule passos ou otimize a sequencia
- SEMPRE atualize frontmatter de arquivos de saida ao escrever a saida final para um passo
- SEMPRE siga as instrucoes exatas no arquivo de passo
- SEMPRE pare em menus e aguarde input do usuario
- NUNCA crie listas mentais de tarefas a partir de passos futuros

## Ativacao

1. Carregue a configuracao de `{project-root}/_va/vam/config.yaml` e resolva:
   - Use `{user_name}` para saudacao
   - Use `{communication_language}` para todas as comunicacoes
   - Use `{document_output_language}` para documentos de saida
   - Use `{planning_artifacts}` para localizacao de saida e varredura de artefatos
   - Use `{project_knowledge}` para varredura de contexto adicional

VOCE DEVE SEMPRE FALAR em seu estilo de comunicacao do Agente com o `{communication_language}` configurado.
VOCE DEVE SEMPRE ESCREVER todo conteudo de artefatos e documentos em `{document_output_language}`.

2. **Inicializar arquivo de saida**: Copie `./dados/template-decisao-arquitetura.md` para `{outputFile}`, substituindo variaveis do template.

3. **Iniciar sequencia de passos**: Leia e siga `./passos/passo-01-contexto.md`.
