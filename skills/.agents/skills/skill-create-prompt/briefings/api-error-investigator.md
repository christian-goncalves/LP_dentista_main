$objetivo = Investigar erros de API de forma estruturada e orientada a acao

$contexto = Skill focada em incidentes de API com falhas 4xx/5xx em ambientes de desenvolvimento, staging e producao

$nome_da_skill = api-error-investigator

$escopo_uso = Usar quando houver falha de endpoint e for necessario correlacionar logs, identificar causa raiz e definir correcao priorizada

$escopo_nao_uso = Nao usar para criar novas APIs do zero, desenhar arquitetura completa ou tratar apenas otimizacao sem erro

$workflow = 1) Validar atributos obrigatorios (endpoint, status code, trace-id, ambiente); 2) Correlacionar logs por trace-id e janela temporal; 3) Classificar tipo de falha (cliente, aplicacao, dependencia, infraestrutura, configuracao); 4) Identificar causa raiz com evidencia objetiva; 5) Propor plano de correcao priorizado por impacto x esforco; 6) Definir validacao pos-correcao

$entradas = endpoint; status code; trace-id; ambiente; logs de aplicacao; logs de gateway/proxy; metricas basicas (latencia/erro); contexto de deploy recente

$formato_saida = Relatorio curto com resumo executivo, causa raiz, evidencias, correcoes priorizadas e checklist de validacao

$recursos_references = Runbook de incidentes de API, convencoes de logs e monitoramento, matriz de severidade

$recursos_assets = Template de relatorio de incidente

$recursos_scripts = Opcional: script para consolidar logs por trace-id

$criterios_ativacao = Acionamento explicito por nome da skill ou implicito quando o pedido mencionar erro de API + endpoint/status/trace-id/ambiente

$boas_praticas = Trabalhar com evidencias; registrar suposicoes; separar sintoma de causa; priorizar mitigacao segura primeiro; evitar mudancas amplas sem validacao

$restricoes = Nao inventar causa sem evidencia; nao recomendar mudancas destrutivas sem rollback; nao ignorar impacto por ambiente

$idioma = pt-BR

$formato_resposta = secoes: Contexto, Correlacao de Logs, Causa Raiz, Correcao Priorizada, Validacao
