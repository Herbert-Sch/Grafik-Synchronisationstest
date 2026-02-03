# Start-Anleitung – Grafik-Synchronisationstest

## Übersicht

Dieses Projekt dient dem Test der Grafik-Synchronisation zwischen einer Kamera (Monitor-Aufnahme) und einem Overlay in OBS/Vmix.

## Betrieb auf dem Server

### Option 1: Statischer Webserver (z.B. nginx, Apache)

Die Anwendung besteht aus statischen HTML- und JS-Dateien. Kopieren Sie den gesamten Projektordner auf den Server und konfigurieren Sie den Webserver so, dass er die Dateien ausliefert.

**Beispiel nginx:**
```nginx
server {
    listen 80;
    server_name sync-test.example.com;
    root /pfad/zum/Grafik-Sync-Test;
    index index.html;
}
```

### Option 2: Python HTTP-Server (für Tests)

```bash
cd /pfad/zum/Grafik-Sync-Test
python3 -m http.server 8080
```

Dann erreichbar unter: `http://localhost:8080` (bzw. Server-IP:8080)

### Option 3: Node.js (z.B. serve)

```bash
npx serve /pfad/zum/Grafik-Sync-Test -p 8080
```

## URLs

- **Index:** `index.html` – Startseite mit Links zu beiden Testseiten
- **Seite 1:** `page1.html` – Vollbild-Uhr (Monitor-Anzeige)
- **Seite 2:** `page2.html` – Transparentes Overlay (OBS/Vmix)

## Verwendung

1. **Seite 1** auf dem Monitor anzeigen, der von der Kamera gefilmt wird.
2. **Seite 2** als Browser-Source in OBS/Vmix einbinden:
   - Transparenter Hintergrund aktivieren
   - Auflösung auf **1920×1080** (Full HD) setzen – Seite 2 ist fest skaliert
3. Uhrzeit und Kreuz-Blitz vergleichen – bei Synchronisation müssen sie exakt übereinstimmen.
