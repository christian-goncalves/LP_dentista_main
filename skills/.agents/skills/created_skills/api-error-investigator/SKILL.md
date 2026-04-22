---
name: api-error-investigator
description: Investigar falhas em APIs correlacionando logs e sinais de execucao para identificar causa raiz e propor correcao priorizada. Use quando houver incidente de endpoint com status code de erro e contexto de trace-id/ambiente.
---

# Objetivo

Investigar erros de API de forma pragmatica, com foco em evidencia tecnica e em plano de correcao priorizado.

# Entradas Obrigatorias

- `endpoint`
- `status code`
- `trace-id`
- `ambiente`

# Entradas Recomendadas

- Janela temporal do incidente
- Logs de aplicacao
- Logs de gateway/proxy/load balancer
- Mudancas recentes (deploy, feature flag, config, dependencia externa)
- Metricas de erro e latencia

# Fluxo

1. Validar se os 4 atributos obrigatorios estao presentes; pedir apenas o que faltar.
2. Correlacionar eventos usando `trace-id` + janela temporal no `ambiente` informado.
3. Separar sintomas da falha e classificar categoria provavel:
   - cliente/contrato
   - aplicacao/regra de negocio
   - dependencia externa
   - infraestrutura/rede
   - configuracao/segredo
4. Identificar causa raiz com evidencias objetivas (log, stack trace, timeout, erro de auth, schema mismatch).
5. Propor correcao priorizada por impacto x esforco:
   - prioridade 1: mitigacao imediata e segura
   - prioridade 2: correcao definitiva
   - prioridade 3: prevencao (observabilidade, testes, alertas)
6. Definir validacao pos-correcao com criterio de sucesso mensuravel.

# Saida Esperada

Responder no formato abaixo:

1. **Contexto do Incidente**
2. **Correlacao de Logs**
3. **Causa Raiz Identificada**
4. **Correcao Priorizada**
5. **Plano de Validacao**

# Boas Praticas

- Explicitar suposicoes quando nao houver evidencia completa.
- Priorizar mitigacao reversivel antes de alteracoes estruturais.
- Diferenciar claramente causa raiz de efeitos colaterais.
- Incluir risco de regressao em cada proposta de correcao.

# Limitacoes

- Nao concluir causa raiz sem dado tecnico minimo.
- Nao propor mudanca destrutiva sem estrategia de rollback.
- Nao extrapolar conclusoes de um ambiente para outro sem validacao.