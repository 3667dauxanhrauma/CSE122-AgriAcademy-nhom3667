$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)

$html = [System.IO.File]::ReadAllText((Join-Path $root 'index.html'), $utf8)
$css  = [System.IO.File]::ReadAllText((Join-Path $root 'styles.css'), $utf8)
$js   = [System.IO.File]::ReadAllText((Join-Path $root 'app.js'), $utf8)

$html = $html.Replace('<link rel="stylesheet" href="styles.css" />', "<style>`n$css`n</style>")
$html = $html.Replace('<script src="app.js"></script>', "<script>`n$js`n</script>")

$out = Join-Path $root 'AgriAcademy-BTL31-public.html'
[System.IO.File]::WriteAllText($out, $html, $utf8)
Write-Output ((Get-Item $out).FullName + ' ' + (Get-Item $out).Length)
