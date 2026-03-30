# Passo 04 - Decisoes Transversais

## Objetivo
Documentar decisoes que impactam multiplos componentes: autenticacao, tratamento de erros, logging, cache, monitoramento e padroes de codigo.

## Instrucoes

### 1. Autenticacao e Autorizacao

Documente com o usuario:

- **Mecanismo de autenticacao:** (JWT, sessoes, OAuth2, SAML)
- **Fluxo de login/registro:** (passo a passo)
- **Modelo de autorizacao:** (RBAC, ABAC, ACL)
- **Papeis e permissoes:** (lista de papeis e o que cada um pode fazer)
- **Armazenamento de sessao:** (cookie, localStorage, server-side)
- **Tempo de expiracao:** (access token, refresh token)
- **Reset de senha:** (fluxo e mecanismo)

### 2. Tratamento de Erros

Defina padroes para toda a aplicacao:

- **Formato de erro padrao:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Mensagem legivel",
    "details": [],
    "requestId": "uuid"
  }
}
```
- **Categorias de erro:** (validacao, autenticacao, autorizacao, negocio, sistema)
- **Codigos HTTP:** Mapeamento de categorias para codigos
- **Erros no frontend:** Como exibir erros ao usuario
- **Erros silenciosos vs expliciots:** O que mostrar vs o que logar

### 3. Logging e Observabilidade

- **Niveis de log:** (debug, info, warn, error, fatal)
- **Formato de log:** (estruturado JSON vs texto)
- **O que logar:** (requisicoes, erros, eventos de negocio, performance)
- **O que NAO logar:** (senhas, tokens, PII)
- **Ferramentas:** (provedor de logs, APM, alertas)
- **Correlacao:** (request ID, trace ID)

### 4. Estrategia de Cache

- **O que cachear:** (queries frequentes, assets, sessoes)
- **Onde cachear:** (memoria, Redis, CDN, browser)
- **Politica de invalidacao:** (TTL, event-driven, manual)
- **Cache headers:** (HTTP caching)

### 5. Monitoramento e Alertas

- **Health checks:** (endpoints, intervalos)
- **Metricas:** (latencia, throughput, erros, saturacao)
- **Alertas:** (condicoes, severidade, destinatarios)
- **Dashboards:** (metricas exibidas)

### 6. Padroes de Codigo

- **Convencoes de nomenclatura:** (arquivos, variaveis, funcoes, classes)
- **Estrutura de pastas:** (padrao por feature vs por tipo)
- **Padroes de importacao:** (absoluto vs relativo)
- **Testes:** (framework, convencao de nomes, localizacao)
- **Linting e formatacao:** (ferramentas, configuracao)

### 7. Anexar ao Documento

Anexe ao arquivo de saida a secao de Decisoes Transversais.

### 8. Menu

```
Decisoes transversais documentadas. O que gostaria de fazer?
[C] Continuar - Prosseguir para documentacao final e revisao
[E] Editar - Modificar alguma decisao transversal
[R] Revisar - Ver o documento ate agora
```

**PARE e AGUARDE input do usuario.**

Quando o usuario selecionar **C**, atualize `passosCompletados` e prossiga para `./passo-05-documentacao.md`.
