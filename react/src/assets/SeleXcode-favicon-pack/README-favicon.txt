SeleXcode favicon package

Files:
- favicon.ico: multi-size browser favicon
- favicon-16x16.png / favicon-32x32.png / favicon-48x48.png: browser PNG icons
- SeleXcode-favicon.png: 512x512 transparent master
- apple-touch-icon.png: iOS home-screen icon
- android-chrome-192x192.png / android-chrome-512x512.png: Android/PWA icons
- site.webmanifest: PWA icon metadata

Add this to the HTML <head>:
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
