param(
  [string]$OpenNextDir = ".open-next",
  [string]$TailLogFile,
  [string]$OutputFile = "chunk-integrity-check.md"
)

Write-Output "[validar_chunks_manifest_local_vs_runtime] openNext=$OpenNextDir tail=$TailLogFile output=$OutputFile"
Write-Output "TODO: verificar chunks citados no runtime contra artefato local e sinalizar mismatch."
