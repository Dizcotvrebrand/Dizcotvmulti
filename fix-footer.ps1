$footerContent = @'
            <div class="footer-grid">
                <div class="footer-col">
                    <a href="#" class="logo">Nex<span class="text-gradient">tv</span></a>
                    <p style="color: var(--text-muted); margin-top: 20px;">Enterprise digital solutions trusted by Fortune 500 companies worldwide.</p>
                </div>

                <div class="footer-col">
                    <h4>Company</h4>
                    <ul class="footer-links">
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>Services</h4>
                    <ul class="footer-links">
                        <li><a href="app-development.html">App Development</a></li>
                        <li><a href="rebrand.html">Rebranding</a></li>
                        <li><a href="vpn.html">VPN Services</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>Connect</h4>
                    <ul class="footer-links">
                        <li><a href="https://t.me/Nextv" target="_blank"><i class="fab fa-telegram"></i> Telegram</a></li>
                        <li><a href="https://wa.me/6281216833353" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a></li>
                    </ul>
                </div>
            </div>
'@

$files = @("about.html", "services.html", "vpn.html", "rebrand.html", "app-development.html", "ui-ux-branding.html", "reseller-panel.html", "subscription.html", "contact.html", "blog.html", "faq.html")

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        $content = $content -replace '(?s)<div class="footer-grid">.*?</div>\s*(?=\s*<div class="copyright")', $footerContent
        Set-Content -Path $file -Value $content
    }
}

Write-Host "Footer restored on all pages!"