param(
  [string]$TailLogFile = "evidencias-tail.log",
  [string]$RequestsLogFile = "evidencias-requests.log",
  [string]$OutputFile = "evidencias-correlacao.md"
)

# Stub: correlacionar por janela de timestamp e assinatura de erro.
Write-Output "[correlacionar_timestamp_status_stack] tail=$TailLogFile requests=$RequestsLogFile output=$OutputFile"
Write-Output "TODO: gerar tabela endpoint -> status -> stack/error signature."
