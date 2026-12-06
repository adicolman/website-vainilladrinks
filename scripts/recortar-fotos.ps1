# Recorta las fotos temporales del sitio desde la imagen de referencia.
# Sin dependencias extra: usa System.Drawing de .NET.
# Salida: public/fotos/*.jpg
#
# Uso: powershell -ExecutionPolicy Bypass -File scripts/recortar-fotos.ps1
#
# Nota: el script evita caracteres no-ASCII en los literales porque
# PowerShell 5.1 lee los .ps1 como ANSI si no tienen BOM.

$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

# La carpeta de inspiracion tiene una "n" con tilde: se localiza por comodin.
$dirInsp = Get-ChildItem -Path $raiz -Directory -Filter 'inspiracion*' | Select-Object -First 1
if (-not $dirInsp) { throw "No se encontro la carpeta de inspiracion en $raiz" }

$fuente = Get-ChildItem -Path $dirInsp.FullName -File -Filter '*.jpg' |
  Sort-Object Length -Descending | Select-Object -First 1
if (-not $fuente) { throw "No se encontro la imagen de referencia en $($dirInsp.FullName)" }

$salida = Join-Path $raiz 'public/fotos'
New-Item -ItemType Directory -Force -Path $salida | Out-Null

# Coordenadas de recorte (px) sobre la imagen de referencia 1440x2987.
$recortes = @(
  @{ n = 'vainilla-berry';    x = 64;   y = 1146; w = 310; h = 282 },
  @{ n = 'mango-sunset';      x = 398;  y = 1146; w = 310; h = 282 },
  @{ n = 'blue-paradise';     x = 732;  y = 1146; w = 310; h = 282 },
  @{ n = 'mojito-casa';       x = 1066; y = 1146; w = 310; h = 282 },
  @{ n = 'daiquiri-frutilla'; x = 64;   y = 1608; w = 310; h = 282 },
  @{ n = 'maracuya-spritz';   x = 398;  y = 1608; w = 310; h = 282 },
  @{ n = 'cookies-cream';     x = 732;  y = 1608; w = 310; h = 282 },
  @{ n = 'limonada-rosa';     x = 1066; y = 1608; w = 310; h = 282 },
  @{ n = 'hero';              x = 760;  y = 110;  w = 600; h = 410 }
)

Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile($fuente.FullName)

try {
  Write-Output ("fuente: " + $fuente.Name + " (" + $src.Width + "x" + $src.Height + ")")
  foreach ($r in $recortes) {
    if (($r.x + $r.w) -gt $src.Width -or ($r.y + $r.h) -gt $src.Height) {
      throw ("Recorte '" + $r.n + "' fuera de los limites de la imagen.")
    }
    $bmp = New-Object System.Drawing.Bitmap($r.w, $r.h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $srcRect = New-Object System.Drawing.Rectangle($r.x, $r.y, $r.w, $r.h)
    $dstRect = New-Object System.Drawing.Rectangle(0, 0, $r.w, $r.h)
    $g.DrawImage($src, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $destino = Join-Path $salida ($r.n + '.jpg')
    $bmp.Save($destino, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output ("ok  " + $r.n + ".jpg")
  }
}
finally {
  $src.Dispose()
}

$total = (Get-ChildItem -Path $salida -Filter '*.jpg').Count
Write-Output ("total: " + $total + " archivos en public/fotos")
