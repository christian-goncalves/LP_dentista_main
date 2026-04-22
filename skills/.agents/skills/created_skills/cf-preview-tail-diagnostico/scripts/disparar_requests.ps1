param(
  [string]$BaseUrl,
  [string]$OutputFile = "evidencias-requests.log"
)

$endpoints = @(
  "/",
  "/api/reunioes-virtuais",
  "/api/diagnostics/scraping-compare",
  "/api/sync/manual"
)

foreach ($endpoint in $endpoints) {
  $url = "$BaseUrl$endpoint"
  Write-Output "[disparar_requests] $url"
  # Stub: trocar por Invoke-WebRequest/Invoke-RestMethod com log de timestamp, status e payload.
}
Write-Output "TODO: salvar evidencias em $OutputFile"
