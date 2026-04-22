param(
  [string]$Ambiente = "preview",
  [int]$DurationSeconds = 120,
  [string]$OutputFile = "evidencias-tail.log"
)

# Stub: adaptar para comando real de tail do ambiente preview (wrangler tail, logs provider, etc).
Write-Output "[capturar_tail] ambiente=$Ambiente duration=${DurationSeconds}s output=$OutputFile"
Write-Output "TODO: conectar ao provedor de logs e persistir linhas relevantes."
