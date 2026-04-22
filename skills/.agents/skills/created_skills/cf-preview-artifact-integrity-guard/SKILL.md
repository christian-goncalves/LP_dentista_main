---
name: cf-preview-artifact-integrity-guard
description: Diagnosticar 500 transversal em preview por inconsistencias de artefato OpenNext (manifest/chunks), correlacionando tail runtime e requests para recomendar correcao minima segura. Use quando houver falha de carga de chunk ou mismatch de bundle no Cloudflare preview.
---

# Objetivo

Investigar de forma pragmatica falhas transversais de runtime no ambiente `preview`, com foco em integridade de artefato OpenNext e quebra do loop de 500.

# Atributos

- `ambiente`: `preview`
- `foco`: `integridade-de-artefato-opennext`
- `escopo`: `endpoints-home-e-apis`
- `restricoes`:
  - `nao-alterar-MEETINGS_STORAGE_BACKEND`
  - `nao-expor-secrets`
  - `nao-deploy-sem-correlacao-tail`
- `saida`: `evidencias-md-log-checklist`

# Funcoes

1. `capturar_tail`
   - Coletar `wrangler tail` em formato JSON durante a janela de teste em `preview`.
   - Persistir arquivo bruto com timestamp para auditoria.
2. `disparar_requests`
   - Disparar endpoints alvo (`/`, `/api/reunioes-virtuais`, `/api/diagnostics/scraping-compare`, `/api/sync/manual`).
   - Registrar timestamp UTC, metodo, endpoint e status.
3. `correlacionar_timestamp_status_stack`
   - Correlacionar cada request com eventos do tail por janela temporal.
   - Gerar tabela `endpoint -> status -> erro/stack -> modulo suspeito`.
4. `validar_chunks_manifest_local_vs_runtime`
   - Comparar chunks referenciados em erro de runtime com artefatos locais em `.open-next`.
   - Sinalizar mismatch entre manifest/chunks esperados e resolucao em runtime.
5. `gerar_hipotese_causa_raiz`
   - Emitir hipotese principal e uma alternativa com nivel de confianca.
   - Separar causa de runtime de sintomas de negocio.
6. `recomendar_correcao_minima`
   - Propor alteracao minima segura de build/deploy para restaurar consistencia do artefato.
   - Preservar restricoes definidas e incluir impacto esperado.
7. `gerar_gate_predeploy`
   - Definir checklist/script de gate para bloquear deploy com artefato parcial ou inconsistente.

# Fluxo

1. Capturar tail bruto no `preview`.
2. Disparar requests alvo e registrar respostas.
3. Correlacionar request/status/stack por timestamp.
4. Validar integridade local de chunks/manifest vs assinatura de erro em runtime.
5. Gerar hipotese principal e alternativa com evidencias.
6. Recomendar correcao minima segura.
7. Gerar gate pre-deploy para o proximo ciclo.

# Saida Esperada

Entregar `evidencias-md-log-checklist` com:

1. **Resumo do Cenario**
2. **Requests Executados**
3. **Trechos de Tail Correlacionados**
4. **Tabela Endpoint x Status x Stack x Modulo**
5. **Hipotese de Causa Raiz (principal + alternativa)**
6. **Correcao Minima Recomendada**
7. **Gate Pre-Deploy**
8. **Confirmacao se loop de diagnostico foi quebrado (sim/nao)**

# Limitacoes

- Nao concluir causa raiz sem correlacao minima request + tail + stack.
- Nao recomendar refatoracao ampla quando houver mitigacao minima segura.
- Nao alterar `MEETINGS_STORAGE_BACKEND` nesta etapa.
- Nao expor tokens, secrets ou identificadores sensiveis em relatorios.
