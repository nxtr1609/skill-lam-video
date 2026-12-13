# Cai cac skill lam video vao thu muc skill cua AI (mac dinh: thu muc skill cua Claude Code).
# File nay chi dung chu khong dau de chay duoc tren moi ban PowerShell.
#
# Dung:
#   powershell -ExecutionPolicy Bypass -File cai-dat\cai_dat.ps1                 noi vao ~\.claude\skills
#   powershell -ExecutionPolicy Bypass -File cai-dat\cai_dat.ps1 -Dich "D:\x"    noi vao thu muc khac
#   powershell -ExecutionPolicy Bypass -File cai-dat\cai_dat.ps1 -Chep           chep han sang, khong noi
#
# Mac dinh tao lien ket thu muc (junction): sua hay cap nhat bo nay la skill doi theo.
# Thu muc da co o noi cai thi BO QUA, khong ghi de, khong xoa.
param(
    [string]$Dich = (Join-Path $HOME ".claude\skills"),
    [switch]$Chep
)
$ErrorActionPreference = "Stop"

$nguon = Join-Path (Split-Path -Parent $PSScriptRoot) "skills"
if (-not (Test-Path -LiteralPath $nguon)) { throw "Khong thay thu muc skills: $nguon" }
if (-not (Test-Path -LiteralPath $Dich)) { New-Item -ItemType Directory -Force -Path $Dich | Out-Null }

$daCai = 0; $boQua = 0
foreach ($thuMuc in Get-ChildItem -LiteralPath $nguon -Directory) {
    $noi = Join-Path $Dich $thuMuc.Name
    if (Test-Path -LiteralPath $noi) {
        Write-Host ("BO QUA (da co san): " + $noi)
        $boQua++
        continue
    }
    if ($Chep) {
        Copy-Item -LiteralPath $thuMuc.FullName -Destination $noi -Recurse
    } else {
        New-Item -ItemType Junction -Path $noi -Target $thuMuc.FullName | Out-Null
    }
    Write-Host ("DA CAI: " + $thuMuc.Name)
    $daCai++
}
Write-Host ""
Write-Host ("Xong: da cai " + $daCai + ", bo qua " + $boQua + ". Noi cai: " + $Dich)
Write-Host "Mo phien AI moi de dung skill."
