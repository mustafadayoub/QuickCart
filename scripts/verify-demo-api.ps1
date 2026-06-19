# QuickCart — API demo verification (matches DEMO_SCRIPT.md backend flow)
# Usage: .\scripts\verify-demo-api.ps1
# Requires backend on http://localhost:5000

$base = "http://localhost:5000"
$ErrorActionPreference = "Stop"

function Test-Api {
  param([string]$Name, [scriptblock]$Block)
  Write-Host "`n[$Name]" -ForegroundColor Cyan
  & $Block
  Write-Host "  OK" -ForegroundColor Green
}

Write-Host "QuickCart API Demo Verification" -ForegroundColor Yellow

Test-Api "Health check" {
  $r = Invoke-RestMethod -Uri "$base/" -TimeoutSec 10
  if (-not $r.message) { throw "No message in response" }
}

Test-Api "GET products (24 catalog)" {
  $products = Invoke-RestMethod -Uri "$base/api/products" -TimeoutSec 10
  if ($products.Count -lt 1) { throw "Expected products in catalog" }
  Write-Host "  Products: $($products.Count)"
  $script:productId = $products[0]._id
}

Test-Api "User login" {
  $body = @{ email = "user@quickcart.com"; password = "user123" } | ConvertTo-Json
  $login = Invoke-RestMethod -Uri "$base/api/auth/login" -Method POST -Body $body -ContentType "application/json"
  if (-not $login.token) { throw "No token returned" }
  $script:userToken = $login.token
  $script:userHeaders = @{ Authorization = "Bearer $userToken"; "Content-Type" = "application/json" }
}

Test-Api "Create order (dummy checkout)" {
  $orderBody = @{
    orderItems = @(@{ product = $productId; quantity = 1 })
    shippingAddress = @{
      address = "123 Demo Street"
      city = "Baghdad"
      postalCode = "10001"
      country = "Iraq"
    }
  } | ConvertTo-Json -Depth 5
  $order = Invoke-RestMethod -Uri "$base/api/orders" -Method POST -Headers $userHeaders -Body $orderBody
  if (-not $order._id) { throw "Order not created" }
  if (-not $order.isPaid) { throw "Expected isPaid=true (dummy payment)" }
  $script:orderId = $order._id
  Write-Host "  Order ID: $orderId"
}

Test-Api "GET my orders" {
  $orders = Invoke-RestMethod -Uri "$base/api/orders/myorders" -Headers $userHeaders
  if ($orders.Count -lt 1) { throw "Expected at least one order" }
}

Test-Api "Admin login + product CRUD" {
  $body = @{ email = "admin@quickcart.com"; password = "admin123" } | ConvertTo-Json
  $admin = Invoke-RestMethod -Uri "$base/api/auth/login" -Method POST -Body $body -ContentType "application/json"
  $adminHeaders = @{ Authorization = "Bearer $($admin.token)"; "Content-Type" = "application/json" }

  $newProduct = @{
    name = "Demo Verify Product"
    description = "Temporary product for API verification"
    price = 99.99
    category = "Accessories"
    stock = 10
    image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
  } | ConvertTo-Json
  $created = Invoke-RestMethod -Uri "$base/api/products" -Method POST -Headers $adminHeaders -Body $newProduct
  $updated = Invoke-RestMethod -Uri "$base/api/products/$($created._id)" -Method PUT -Headers $adminHeaders -Body (@{ name = "Demo Verify Product Updated" } | ConvertTo-Json)
  Invoke-RestMethod -Uri "$base/api/products/$($created._id)" -Method DELETE -Headers $adminHeaders | Out-Null
}

Write-Host "`nAll demo API steps passed." -ForegroundColor Green
Write-Host "Open http://localhost:3000 for UI demo (filters, cart, footer)." -ForegroundColor Yellow
