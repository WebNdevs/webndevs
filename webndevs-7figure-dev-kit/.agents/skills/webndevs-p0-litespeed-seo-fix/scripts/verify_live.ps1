param(
    [string]$BaseUrl = "https://webndevs.com"
)

$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$failures = 0

function Report-Check($name, $passed, $detail) {
    if ($passed) {
        Write-Host "[PASS] $name -> $detail" -ForegroundColor Green
    } else {
        Write-Host "[FAIL] $name -> $detail" -ForegroundColor Red
        $script:failures++
    }
}

Write-Host "`n=== WebNDevs Live Production Verification ($BaseUrl) ===`n"

# 1. Homepage Security Headers & Title & Logo & GA4
try {
    $homeResp = Invoke-WebRequest -Uri $BaseUrl -UseBasicParsing -TimeoutSec 20
    $h = $homeResp.Headers
    Report-Check "Homepage HTTP 200" ($homeResp.StatusCode -eq 200) "Status=$($homeResp.StatusCode), Size=$($homeResp.Content.Length) bytes"
    Report-Check "HTML Size < 150KB" ($homeResp.Content.Length -lt 153600) "$($homeResp.Content.Length) bytes"
    Report-Check "HSTS Header" ([bool]$h['Strict-Transport-Security']) "$($h['Strict-Transport-Security'])"
    Report-Check "X-Frame-Options" ([bool]$h['X-Frame-Options']) "$($h['X-Frame-Options'])"
    Report-Check "X-Content-Type-Options" ($h['X-Content-Type-Options'] -eq 'nosniff') "$($h['X-Content-Type-Options'])"
    Report-Check "Referrer-Policy" ([bool]$h['Referrer-Policy']) "$($h['Referrer-Policy'])"

    $title = ''
    if ($homeResp.Content -match '<title[^>]*>(.*?)</title>') { $title = $matches[1] }
    Report-Check "Brand Title (WebNDevs, no WND)" ($title -match 'WebNDevs' -and $title -notmatch 'WND Digital Agency') $title

    $hasLazyLogo = $homeResp.Content -match 'alt="WebNDevs Logo"[^>]*loading="lazy"'
    Report-Check "Header Logo NOT Lazy" (-not $hasLazyLogo) "loading='lazy' present=$hasLazyLogo"

    $hasGA = $homeResp.Content -match 'G-[A-Z0-9]+|googletagmanager'
    Report-Check "GA4 Tracking Installed" $hasGA "Found GA4/GTM=$hasGA"

    $hasOldPhone = $homeResp.Content -match '9950916258'
    $hasOldEmail = $homeResp.Content -match 'hitesh@webndevs\.com'
    Report-Check "Unified NAP (No old schema phone/email)" (-not $hasOldPhone -and -not $hasOldEmail) "oldPhone=$hasOldPhone, oldEmail=$hasOldEmail"
} catch {
    Report-Check "Homepage Fetch" $false $_.Exception.Message
}

# 2. Soft-404 Fix Check
try {
    $r404 = Invoke-WebRequest -Uri "$BaseUrl/definitely-nonexistent-seo-check-404" -UseBasicParsing -TimeoutSec 15
    Report-Check "Soft-404 Fixed (Must return 404)" $false "Returned HTTP $($r404.StatusCode) instead of 404!"
} catch {
    $sc = 0
    if ($_.Exception.Response) { $sc = [int]$_.Exception.Response.StatusCode }
    Report-Check "Soft-404 Fixed (Must return 404)" ($sc -eq 404) "Returned HTTP $sc"
}

# 3. llms.txt Check
try {
    $llms = Invoke-WebRequest -Uri "$BaseUrl/llms.txt" -UseBasicParsing -TimeoutSec 15
    $ct = $llms.Headers['Content-Type']
    $isPlain = ($ct -match 'text/plain') -and ($llms.Content -notmatch '<!DOCTYPE html')
    Report-Check "llms.txt Plain Text" $isPlain "Status=$($llms.StatusCode), Content-Type=$ct, Length=$($llms.Content.Length)"
} catch {
    Report-Check "llms.txt Fetch" $false $_.Exception.Message
}

# 4. OG Image Size Check
try {
    $og = Invoke-WebRequest -Uri "$BaseUrl/og-image.jpg" -Method Head -UseBasicParsing -TimeoutSec 15
    $sz = [int]$og.Headers['Content-Length']
    Report-Check "OG Image < 300KB" ($sz -gt 0 -and $sz -lt 307200) "$sz bytes"
} catch {
    Report-Check "OG Image Fetch" $false $_.Exception.Message
}

# 5. Satisfaction Metric Consistency & Existing Core Routes Check
try {
    $about = (Invoke-WebRequest -Uri "$BaseUrl/about" -UseBasicParsing -TimeoutSec 15).Content
    Report-Check "About Page Satisfaction = 98%" ($about -notmatch '99% Client Satisfaction') "Checked for 99% mismatch"
} catch {
    Report-Check "About Page Fetch" $false $_.Exception.Message
}

foreach ($route in @('/services', '/services/web-development', '/case-studies', '/blogs', '/free-tools', '/solutions/customer-support', '/contact', '/sitemap.xml', '/robots.txt')) {
    try {
        $rr = Invoke-WebRequest -Uri "$BaseUrl$route" -UseBasicParsing -TimeoutSec 15
        Report-Check "Existing Route $route" ($rr.StatusCode -eq 200) "HTTP $($rr.StatusCode)"
    } catch {
        Report-Check "Existing Route $route" $false $_.Exception.Message
    }
}

Write-Host "`nSummary: $failures failed check(s).`n"
if ($failures -gt 0) { exit 1 } else { exit 0 }

