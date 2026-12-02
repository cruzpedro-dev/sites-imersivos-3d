# Instala (ou atualiza) as skills e os agentes desta coleção no Claude Code deste PC.
#
# Uso (PowerShell, dentro da pasta do repositório):
#   powershell -ExecutionPolicy Bypass -File .\instalar.ps1
#
# - Cada pasta de skills\ vai para %USERPROFILE%\.claude\skills\ (substitui a versão antiga inteira).
# - Cada arquivo de agentes\ vai para %USERPROFILE%\.claude\agents\.
# - Rode de novo depois de cada "git pull".
# - Uma skill instalada que tenha o arquivo ".copia-local" dentro NÃO é substituída
#   (é uma versão adaptada só deste PC; atualize à mão).
# - Skills e agentes que não são desta coleção não são tocados.

$ErrorActionPreference = 'Stop'
$origem      = $PSScriptRoot
$destSkills  = Join-Path $env:USERPROFILE '.claude\skills'
$destAgentes = Join-Path $env:USERPROFILE '.claude\agents'
New-Item -ItemType Directory -Force -Path $destSkills, $destAgentes | Out-Null

Write-Host 'Skills:'
Get-ChildItem -Directory -Path (Join-Path $origem 'skills') | ForEach-Object {
    $nome = $_.Name
    $alvo = Join-Path $destSkills $nome
    if (Test-Path (Join-Path $alvo '.copia-local')) {
        Write-Host "  - $nome  (pulada: cópia local deste PC, atualize à mão)"
        return
    }
    if (Test-Path $alvo) { Remove-Item -Recurse -Force -Path $alvo }
    Copy-Item -Recurse -Path $_.FullName -Destination $alvo
    Write-Host "  + $nome"
}

Write-Host 'Agentes:'
Get-ChildItem -File -Path (Join-Path $origem 'agentes') -Filter '*.md' | ForEach-Object {
    Copy-Item -Force -Path $_.FullName -Destination (Join-Path $destAgentes $_.Name)
    Write-Host "  + $($_.Name)"
}

Write-Host ''
Write-Host 'Pronto. Abra uma conversa nova no Claude Code para ele carregar as skills.'
