@echo off
setlocal

if /I "%1"=="--rebuild" (
  docker compose up --build -d
) else (
  docker compose up -d
)

echo TicTacToe is starting:
echo  - Client: http://localhost:3000
echo  - Server: http://localhost:4000

endlocal

