param(
  [switch]$Rebuild
)

if ($Rebuild) {
  docker compose up --build -d
} else {
  docker compose up -d
}

Write-Host "TicTacToe is starting:"
Write-Host " - Client: http://localhost:3000"
Write-Host " - Server: http://localhost:4000"

