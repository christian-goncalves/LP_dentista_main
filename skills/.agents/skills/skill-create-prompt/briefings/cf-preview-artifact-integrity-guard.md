$objetivo = Diagnosticar e quebrar loop de 500 em preview com foco em integridade de artefato OpenNext

$contexto = Skill para incidentes Cloudflare preview em que page/API falham por mismatch de manifest/chunks no runtime

$nome_da_skill = cf-preview-artifact-integrity-guard

$escopo_uso = Usar quando houver 500 transversal em preview com suspeita de inconsistencia de bundle OpenNext

$escopo_nao_uso = Nao usar para refatorar regras de negocio, mudar backend de storage ou tratar apenas melhoria de performance sem incidente

$workflow = capturar_tail -> disparar_requests -> correlacionar_timestamp_status_stack -> validar_chunks_manifest_local_vs_runtime -> gerar_hipotese_causa_raiz -> recomendar_correcao_minima -> gerar_gate_predeploy

$entradas = ambiente=preview; foco=integridade-de-artefato-opennext; escopo=endpoints-home-e-apis; restricoes=nao-alterar-MEETINGS_STORAGE_BACKEND,nao-expor-secrets,nao-deploy-sem-correlacao-tail

$formato_saida = evidencias-md-log-checklist com tabela endpoint/status/stack/modulo, hipotese principal+alternativa, correcao minima e gate pre-deploy

$recursos_references = Endpoints alvo e comando de tail preview

$recursos_assets = Template de evidencias e checklist de validacao

$recursos_scripts = Scripts de captura, correlacao, validacao de chunks e gate pre-deploy

$criterios_ativacao = Explicito por nome da skill ou implicito quando o pedido mencionar preview + chunk load error + artifact mismatch

$boas_praticas = Priorizar evidencia de runtime, correlacionar por timestamp, separar causa de sintoma, propor menor alteracao segura

$restricoes = Nao deploy sem correlacao, nao alterar MEETINGS_STORAGE_BACKEND, nao expor secrets

$idioma = pt-BR

$formato_resposta = Tabela de correlacao + causa raiz provavel + risco/impacto + correcao minima + status do loop de diagnostico
