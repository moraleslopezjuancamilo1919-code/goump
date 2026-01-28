Goump — Paquete listo para AWS S3 + CloudFront + dominio (Hostinger)

Estructura
- /assets/style.css, /assets/main.js, /assets/logo-goump.png, /assets/favicon.ico (opcional)
- index.html

Pasos rápidos (detallados):
1) S3 (bucket www.goump.com), habilitar Static website hosting (index.html), usar OAC con CloudFront.
2) CloudFront: origen S3, redirigir HTTP→HTTPS, CNAMEs goump.com y www.goump.com, cert de ACM (us-east-1).
3) ACM: solicitar certificado para goump.com y www.goump.com, verificar por DNS en Hostinger.
4) DNS (Hostinger): CNAME www → dominio CloudFront. Apex redirige a www si no hay ALIAS.
5) Formspree: reemplaza action del form en index.html por tu endpoint.
logo-goup.png