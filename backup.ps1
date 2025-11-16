# Backup script - creates a timestamped ZIP of the project
# Usage: right-click backup.ps1 and select "Run with PowerShell"
# OR: open PowerShell and run: & ".\backup.ps1"

$src = "C:\Users\DELL\Desktop\app\New folder\task list"
$dstFolder = "C:\Users\DELL\Desktop\backups"

# Create timestamp
$ts = (Get-Date).ToString('yyyyMMdd-HHmmss')
$zip = Join-Path $dstFolder "task-list-$ts.zip"

# Create backup folder if needed
Write-Host "Creating backup folder..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $dstFolder -Force | Out-Null

# Create zip
Write-Host "Creating backup: $zip" -ForegroundColor Cyan
Compress-Archive -Path "$src\*" -DestinationPath $zip -Force

Write-Host "✓ Backup complete: $zip" -ForegroundColor Green
Write-Host "Opening backup folder..." -ForegroundColor Cyan

# Open folder
Invoke-Item $dstFolder
