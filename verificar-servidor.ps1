# Script para verificar el servidor
Write-Host "Verificando servidor de desarrollo..." -ForegroundColor Cyan

# Verificar si hay procesos de Node
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Host "✓ Procesos de Node encontrados:" -ForegroundColor Green
    $nodeProcesses | Format-Table Id, ProcessName, StartTime
} else {
    Write-Host "✗ No hay procesos de Node corriendo" -ForegroundColor Red
    Write-Host "Ejecuta: npm run dev" -ForegroundColor Yellow
}

# Verificar puertos
Write-Host "`nVerificando puertos..." -ForegroundColor Cyan
$port3000 = netstat -ano | findstr :3000
$port3001 = netstat -ano | findstr :3001

if ($port3000) {
    Write-Host "✓ Puerto 3000 está en uso" -ForegroundColor Green
    Write-Host "  Accede a: http://localhost:3000" -ForegroundColor Yellow
} elseif ($port3001) {
    Write-Host "✓ Puerto 3001 está en uso" -ForegroundColor Green
    Write-Host "  Accede a: http://localhost:3001" -ForegroundColor Yellow
} else {
    Write-Host "✗ No hay servidor corriendo" -ForegroundColor Red
    Write-Host "Ejecuta: npm run dev" -ForegroundColor Yellow
}

Write-Host "`nPresiona cualquier tecla para continuar..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

