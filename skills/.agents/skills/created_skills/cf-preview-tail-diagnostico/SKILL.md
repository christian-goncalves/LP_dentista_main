---
name: cf-preview-tail-diagnostico
description: Diagnosticar falhas no ambiente preview com correlacao de tail logs do Cloudflare, requests direcionados e hipotese de causa raiz com correcao minima recomendada. Use quando houver erro ou comportamento inconsistente nos endpoints mapeados de preview.
---

# Objetivo

Investigar de forma pragmatica incidentes no `preview`, coletando evidencia objetiva e produzindo um diagnostico acionavel.

# Atributos

- `ambiente`: `preview`
- `endpoints`:
  - `/`
  - `/api/reunioes-virtuais`
  - `/api/diagnostics/scraping-compare`
  - `/api/sync/manual`
- `saida`: `evidencias_md_log`

# Funcoes

1. `capturar_tail`
   - Coletar tail logs do ambiente `preview` durante a janela de teste.
   - Marcar timestamps relevantes e erros (4xx/5xx/exception/timeout).
2. `disparar_requests`
   - Executar requests nos 4 endpoints definidos, com registro de horario, metodo, payload e status.
   - Repetir chamadas quando necessario para validar intermitencia.
3. `correlacionar_timestamp_status_stack`
   - Correlacionar cada request com entradas de log por timestamp.
   - Mapear `endpoint -> status -> stack/error signature`.
4. `gerar_hipotese_causa_raiz`
   - Sintetizar causa raiz mais provavel com base nas evidencias.
   - Separar causa principal de sintomas e efeitos colaterais.
5. `recomendar_correcao_minima`
   - Propor a menor alteracao segura para mitigar e corrigir o problema.
   - Incluir risco, impacto esperado e validacao pos-fix.

# Fluxo

1. Iniciar captura de tail logs em `preview`.
2. Disparar requests nos endpoints alvo e registrar evidencias tecnicas.
3. Correlacionar logs e respostas por timestamp/status/stack.
4. Formular hipotese de causa raiz com nivel de confianca.
5. Recomendar correcao minima e plano objetivo de validacao.

# Saida Esperada

Entregar `evidencias_md_log` com:

1. **Resumo do Cenario**
2. **Requests Executados**
3. **Trechos de Tail Correlacionados**
4. **Hipotese de Causa Raiz**
5. **Correcao Minima Recomendada**
6. **Checklist de Validacao**

# Limitacoes

- Nao concluir causa raiz sem correlacao minima de request + log.
- Nao recomendar refatoracao ampla quando houver mitigacao simples e segura.
- Nao extrapolar diagnostico de `preview` para `production` sem validacao dedicada.
