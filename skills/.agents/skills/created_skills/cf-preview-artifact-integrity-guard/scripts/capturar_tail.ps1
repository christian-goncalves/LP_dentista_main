param(
  [string]$ServiceName = "landing-impulsionamento-main",
  [string]$Env = "preview",
  [string]$OutputFile = "preview-tail-raw.log"
)

Write-Output "[capturar_tail] service=$ServiceName env=$Env output=$OutputFile"
Write-Output "TODO: executar wrangler tail em json e persistir log bruto por timestamp."
