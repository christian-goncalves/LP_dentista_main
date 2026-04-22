param(
  [string]$TailLogFile,
  [string]$RequestsLogFile,
  [string]$OutputFile = "preview-tail-correlation.md"
)

Write-Output "[correlacionar_timestamp_status_stack] tail=$TailLogFile requests=$RequestsLogFile output=$OutputFile"
Write-Output "TODO: gerar tabela endpoint -> status -> erro/stack -> modulo suspeito."
