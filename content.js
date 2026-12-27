/* ---------- Content: edit texts and categories here ---------- */
const CATS = [
  {
    id: 'jarvis', nav: 'Jarvis', name: 'Jarvis',
    c: ['#170305', '#a32608', '#ffb02e'], a: '#ff7d3b', on: '#250602',
    short: 'Mein eigener KI-Assistent für Windows. Er hört auf „Hey Jarvis“, spricht mit mir und bedient den PC.',
    lead: 'Mein eigener KI-Assistent für Windows. Ich sage „Hey Jarvis“, und er antwortet, sucht, baut und klickt für mich.',
    links: [['Jarvis herunterladen', '#jarvis/download']],
    facts: [['System', 'Windows 10 oder 11'], ['KI auf dem PC', 'Qwen über Ollama'], ['Live-Gespräch', 'Gemini']],
    parts: [
      ['Reden', [
        ['Hey Jarvis', 'Das Weckwort startet sofort einen Anruf.'],
        ['Dazwischenreden', 'Er hört auf zu sprechen, sobald ich etwas sage.'],
        ['Stimmsperre', 'Auf Wunsch reagiert er nur auf meine Stimme.'],
        ['Ohne Internet', 'Dann übernimmt die KI auf dem eigenen PC.']]],
      ['PC bedienen', [
        ['Programme und Spiele', 'Öffnen und installieren über Steam, Epic und winget.'],
        ['YouTube und Browser', 'Suchen, abspielen, spulen und Vollbild per Sprache.'],
        ['Dateien finden', 'Sucht auf dem PC und liest auch PDF und Word.'],
        ['„Clip das“', 'Speichert die letzten 60 Sekunden als Video.']]],
      ['Zeigen und bauen', [
        ['Weltkarte', 'Fliegt zu Orten und zeigt Routen.'],
        ['Mein PC in 3D', 'Zum Anklicken, mit Röntgenblick und Wärmebild.'],
        ['3D-Modelle', 'Baut mit Blender Häuser und Gegenstände.'],
        ['Aussehen', 'Mehrere Farbwelten und ein Look aus dem Jahr 2500.']]],
      ['Merken', [
        ['Gedächtnis', 'Behält, was ich ihm sage, und vergisst es auf Wunsch.'],
        ['Kalender und Timer', 'Trägt Termine ein und meldet sich rechtzeitig.'],
        ['Aus Fehlern lernen', '„Das war falsch“ reicht, und er merkt sich die Korrektur.']]]
    ]
  },
  {
    id: 'minecraft-mod', nav: 'Minecraft-Mod', tiny: 'Mod', name: 'Turtle Tweaks',
    c: ['#011413', '#067a68', '#b4ff5a'], a: '#35e8bd', on: '#00211b',
    short: 'Meine Minecraft-Mod mit vielen kleinen Verbesserungen: Anzeigen, Warnungen und Helfer, alle einzeln schaltbar.',
    lead: 'Meine Minecraft-Mod mit vielen kleinen Verbesserungen. Jede lässt sich einzeln an- und ausschalten und anpassen.',
    links: [['Mod herunterladen', '#minecraft-mod/download']],
    facts: [['Version', '0.12.1.1'], ['Minecraft', '1.21.11'], ['Braucht', 'Fabric und Fabric API'], ['Java', '21 oder neuer']],
    parts: [
      ['Anzeigen', [
        ['Koordinaten und Uhrzeit', 'Immer im Blick, ohne F3 zu drücken.'],
        ['Ausrüstung und Werkzeug', 'Mit dem Zustand der Sachen.'],
        ['Inventar', 'Zeigt die Plätze direkt auf dem Bildschirm.'],
        ['Essen, Effekte, Leistung', 'Dazu Server und Sitzung.'],
        ['HUD Studio', 'Position, Größe, Farbe und Deckkraft je Anzeige.']]],
      ['Schutz', [
        ['Anti Tool Break', 'Schützt Werkzeuge, bevor sie kaputtgehen.'],
        ['Drop Tweak', 'Ausgewählte Items fallen nicht aus Versehen weg.'],
        ['Rüstungswarnung', 'Meldet sich, wenn die Haltbarkeit niedrig ist.'],
        ['Anti-Logout', 'Verhindert, dass man aus Versehen die Welt verlässt.']]],
      ['Helfer', [
        ['Todeskoordinaten', 'Speichert, wo man zuletzt gestorben ist.'],
        ['Stoppuhr und Checkliste', 'Für Farmen, Bauprojekte und Speedruns.'],
        ['Fuel Time', 'Schätzt, wie lange der Ofen noch braucht.'],
        ['Item Highlight', 'Hebt ausgewählte Items auf dem Boden hervor.'],
        ['Song HUD', 'Zeigt unter Windows, welches Lied gerade läuft.'],
        ['Turtle Profiles', 'Einstellungen speichern und als Code verschicken. Notizen und Koordinaten bleiben bei dir.']]]
    ]
  },
  {
    id: 'spiele', nav: 'Spiele', name: 'Spiele',
    c: ['#10031f', '#7a0f6b', '#ffcf33'], a: '#ff6aa6', on: '#27020f',
    short: 'Meine Roblox-Spiele: Böller zünden in KRAWUMM! und Pommes anbauen in Papa Frita. Dazu ein Spiel für den Browser.',
    lead: 'Meine Roblox-Spiele und ein Tower Defense für den Browser. Alle selbst gebaut.',
    links: [['KRAWUMM! spielen', 'https://www.roblox.com/games/134301529490622', 'boeller'], ['Papa Frita spielen', 'https://www.roblox.com/games/92318032154002', 'fritten']],
    facts: [['Roblox', 'KRAWUMM! und Papa Frita'], ['Browser', 'Papa Fritas TD']],
    parts: [
      ['KRAWUMM! Böller Simulator', [
        ['100 Böller', 'Kaufen, hinstellen, anzünden und Geld verdienen.'],
        ['Alles geht kaputt', 'Krater im Boden, Häuser stürzen ein.'],
        ['Tag und Nacht', 'Um Mitternacht gibt es doppeltes Geld.'],
        ['Spielen', '', 'KRAWUMM! auf Roblox öffnen', 'https://www.roblox.com/games/134301529490622']]],
      ['Papa Frita', [
        ['Pommes anbauen', 'Mit 3 Dollar starten, pflanzen, ernten und verkaufen.'],
        ['19 Sorten', 'Von Papa Frita über Ice und Lava bis Hacker.'],
        ['Pets aus Eiern', '10 Eierstufen mit je 5 Tieren, die beim Gärtnern helfen.'],
        ['Tag und Nacht', 'Nachts können andere Früchte klauen.'],
        ['Wächst weiter', 'Der Garten wächst, auch wenn man nicht spielt.'],
        ['Spielen', '', 'Papa Frita auf Roblox öffnen', 'https://www.roblox.com/games/92318032154002']]],
      ['Papa Fritas TD', [
        ['Tower Defense', 'Affen werfen Gabeln auf Kartoffeln.'],
        ['3 Upgrades', 'Tempo, Reichweite und Durchschlag.'],
        ['Ziel', 'Runde 20 schaffen.']]]
    ]
  },
  {
    id: 'videos', nav: 'Videos', name: 'Videos',
    c: ['#150e00', '#8a5a00', '#fff2b0'], a: '#ffd428', on: '#251900',
    short: 'Animierte Kurzvideos aus Blender. Mit Klötzchenfiguren, verrückten Regeln und einer Gans.',
    lead: 'Animierte Kurzvideos, gebaut mit Blender und Python. Meistens im Hochformat für TikTok.',
    links: [['TikTok öffnen', 'https://www.tiktok.com/@fiete_ytx', 'tiktok'], ['YouTube öffnen', 'https://www.youtube.com/@fitex_yt', 'youtube']],
    facts: [['Format', '1080 × 1920'], ['Gebaut mit', 'Blender und Python']],
    parts: [
      ['In this town', [
        ['Die Idee', 'Eine Stadt mit einer verrückten Regel, erzählt von einem Kind.'],
        ['Gans Gerald', 'Die Folge mit dem Führerschein.'],
        ['Ausreden', 'Jede Ausrede wird am nächsten Tag wahr.'],
        ['Roboter-Captcha', 'Jeder muss morgens beweisen, dass er kein Roboter ist.']]],
      ['Roter Beat-Edit', [
        ['Sundial', 'Schnelle Schnitte, rote Silhouetten und Glitch-Effekte.'],
        ['Musik', 'Mit eigenem Techno-Track.']]]
    ]
  },
  {
    id: 'zuruf', nav: 'Zuruf', name: 'Zuruf',
    c: ['#031319', '#14606e', '#ffc145'], a: '#ffc145', on: '#241800',
    short: 'Meine App zum Anrufen, Streamen und Schreiben. Dateien dürfen so groß sein, wie ihr wollt.',
    lead: 'Meine Windows-App für zwei: anrufen, Spiele streamen, schreiben und Dateien ohne Größenlimit schicken. Alles geht direkt von PC zu PC.',
    links: [['Zuruf herunterladen', '#zuruf/download']],
    facts: [['Version', '1.2.0'], ['System', 'Windows 10 oder 11'], ['Konto', 'nicht nötig'], ['Gebaut mit', 'Electron und WebRTC']],
    parts: [
      ['Anrufen', [
        ['Mit Code verbinden', 'Einmal den Code vom Freund eingeben, danach findet ihr euch von selbst.'],
        ['Stimme und Kamera', 'Mikrofon oder alles stummschalten, Lautstärke und Kamera direkt im Anruf.'],
        ['Soundboard', 'Acht Geräusche für den Anruf, von der Tröte bis zum Applaus. Ihr hört sie beide.'],
        ['Zu zweit', 'Mehrere Freunde gehen, ein Anruf ist aber immer zu zweit.']]],
      ['Streamen', [
        ['Spiel oder Bildschirm', 'Ein einzelnes Fenster oder alles, bis etwa 60 Bilder pro Sekunde.'],
        ['Spielton', 'Auf Wunsch hört dein Freund nur den Ton aus diesem Fenster.'],
        ['Über die Grafikkarte', 'H.265 oder H.264, je nachdem, was beide PCs können.']]],
      ['Schreiben und schicken', [
        ['Ohne Größenlimit', 'Fotos, Videos und Dateien, auch viele Gigabyte.'],
        ['Geht weiter', 'Bricht die Verbindung ab, lädt die Datei später an derselben Stelle weiter.'],
        ['Chat', 'Antworten, bearbeiten, durchsuchen und mit Emojis reagieren.'],
        ['GIFs und Sticker', 'Zwölf Sticker sind dabei, eigene Bilder und GIFs kommen dazu. Was dir gefällt, speicherst du als Favorit.'],
        ['Auch offline', 'Textnachrichten kommen an, sobald dein Freund wieder da ist.']]],
      ['Aussehen', [
        ['Sechs Farbwelten', 'Von Lagune bis Glut. Jeder sucht sich seine eigene aus.'],
        ['Freundeskarte', 'Seit wann ihr befreundet seid, wie lange ihr schon geredet habt und eure geteilten Bilder.']]]
    ]
  }
];

/* ---------- Social accounts: c = background, a = accent, d = logo path in a 24 x 24 box ---------- */
const SOCIALS = [
  {id: 'tiktok', name: 'TikTok', user: 'Fiete_YTX', url: 'https://www.tiktok.com/@fiete_ytx', c: ['#03070c', '#0a4f59', '#fe2c55'], a: '#3df1ea', on: '#001a1c',
    d: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'},
  {id: 'youtube', name: 'YouTube', user: 'fitex_yt', url: 'https://www.youtube.com/@fitex_yt', c: ['#120204', '#7d0a14', '#ff8a6a'], a: '#ff5a5a', on: '#240003',
    d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'},
  {id: 'roblox', name: 'Roblox', user: 'Fitex_Yt', url: 'https://www.roblox.com/users/profile?username=Fitex_Yt', c: ['#070a14', '#2b3f78', '#b9c8ff'], a: '#e6ebff', on: '#0a0f24',
    d: 'M18.926 23.998 0 18.892 5.075.002 24 5.108ZM15.348 10.09l-5.282-1.453-1.414 5.273 5.282 1.453z'},
  {id: 'discord', name: 'Discord', user: 'Fiete_YTX', url: '', c: ['#070a20', '#2f3bb8', '#b7bdff'], a: '#98a2ff', on: '#070a2a',
    d: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'}
];

/* Downloads of the public website. The files lie in downloads/. After changing a file, update size and sha. */
const DOWNLOADS = [
  {
    cat: 'jarvis', name: 'Jarvis für Windows', button: 'Jarvis herunterladen', file: 'Jarvis-Installer.exe', version: 'Version 25', date: '27.12.2026',
    link: 'https://fieteytx.github.io/downloads/Jarvis-Installer.exe', size: 3583488, sha: '1a8bba3d8fe54744912aae74721b42978f09a723e1f97da2f0409e071ad3c34b',
    needs: [['Zugangscode', 'bekommst du nur von mir'], ['System', 'Windows 10 oder 11, 64 Bit'], ['Browser', 'Edge, Chrome, Brave oder Vivaldi'], ['Freier Platz', 'mindestens 2,5 GB'], ['Lädt beim Einrichten', 'etwa 800 MB']],
    warn: ['Jarvis kann Sicherheitslücken haben', [
      'Jarvis ist ein Hobbyprojekt. Ich habe ihn geprüft und gefundene Lücken geschlossen, trotzdem können noch welche drin sein.',
      'Er darf Programme starten, Dateien lesen und Befehle ausführen. Vor heiklen Schritten fragt er. Lies die Frage, bevor du Ja sagst.',
      'Das Mikrofon wartet auf „Hey Jarvis“. Je nach Einstellung gehen Sprache und Texte an Google, Microsoft und andere Dienste. Schaut Jarvis mit deinem Google-Schlüssel auf den Bildschirm, zum Beispiel um etwas anzuklicken, geht ein Bild vom ganzen Bildschirm an Google.',
      'Er läuft nur mit einem Zugangscode von mir. Ich kann ihn begrenzen und jederzeit ausschalten, dann startet Jarvis bei dir nicht mehr.',
      'Er aktualisiert sich nicht von selbst. Neue Versionen gibt es nur hier. Hast du Jarvis schon, macht der neue Installer nur das Update und deine Einstellungen bleiben.']],
    steps: [
      'Vergleiche die Prüfsumme, wenn du die Datei nicht direkt von dieser Seite hast.',
      'Starte Jarvis-Installer.exe. Windows warnt dabei, weil die Datei keine Signatur hat.',
      'Wenn du mir vertraust: „Weitere Informationen“, dann „Trotzdem ausführen“. Sonst brich hier ab.',
      'Gib beim ersten Start deinen Zugangscode ein. Er gilt für einen PC.',
      'Folge der Einrichtung. Für Live-Gespräche brauchst du einen eigenen Schlüssel von Google.']
  },
  {
    cat: 'minecraft-mod', name: 'Turtle Tweaks', button: 'Mod herunterladen', file: 'turtletweaks-0.12.1.1.jar', version: 'Version 0.12.1.1', date: '24.12.2026',
    link: 'https://fieteytx.github.io/downloads/turtletweaks-0.12.1.1.jar', size: 142385, sha: 'ef45c601100884673b84fcd9ee6990b8e0d483aae72c77e63a96a7863bc0d893',
    needs: [['Minecraft', 'Java Edition 1.21.11'], ['Fabric Loader', '0.18 oder neuer'], ['Dazu', 'Fabric API'], ['Java', '21 oder neuer']],
    warn: ['Gut zu wissen', [
      'Die Mod ist ein Hobbyprojekt und kann Fehler haben. Mach vorher eine Kopie von wichtigen Welten.',
      'Nicht jeder Server erlaubt Mods. Frag nach, bevor du sie dort benutzt.',
      'Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.']],
    steps: [
      'Installiere den <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> für Minecraft 1.21.11.',
      'Lade die passende <a href="https://modrinth.com/mod/fabric-api" target="_blank" rel="noopener">Fabric API</a> herunter.',
      'Leg beide JAR-Dateien in den Ordner <code>.minecraft/mods</code>.',
      'Starte Minecraft mit dem Fabric-Profil.']
  },
  {
    /* Too big for the repository (GitHub allows 100 MB per file), so this one is attached to a release of it. */
    cat: 'zuruf', name: 'Zuruf für Windows', button: 'Zuruf herunterladen', file: 'Zuruf-Setup.exe', version: 'Version 1.2.0', date: '27.12.2026',
    link: 'https://github.com/FieteYTX/fieteytx.github.io/releases/download/zuruf-1.2.0/Zuruf-Setup.exe', size: 113802114, sha: '75d4038fbad31a1ebec27c0d21b5feca61893fad1be64b5b2e3691a8e51ca1b0',
    needs: [['System', 'Windows 10 oder 11, 64 Bit'], ['Zu zweit', 'Dein Freund braucht Zuruf auch'], ['Freier Platz', 'etwa 500 MB'], ['Zugangscode', 'nicht nötig']],
    warn: ['Gut zu wissen', [
      'Zuruf ist ein Hobbyprojekt und ganz neu. Es kann Fehler und Sicherheitslücken haben.',
      'Gib deinen Code nur Leuten, die du kennst. Weil ihr direkt verbunden seid, kann dein Freund deine IP-Adresse sehen und du seine.',
      'Dateien kommen nur an, wenn beide online sind. Öffne Programme nur, wenn du dem Absender vertraust.',
      'Manche Router lassen keine direkte Verbindung zu. Dann sagt Zuruf dir das.',
      'Ab Version 1.2.0 sagt Zuruf dir, wenn es eine neue Version gibt, und installiert sie, sobald du auf den Knopf klickst. Ältere Versionen musst du einmal von Hand ersetzen.']],
    steps: [
      'Vergleiche die Prüfsumme, wenn du die Datei nicht direkt von dieser Seite hast.',
      'Du hast schon Zuruf? Beende es zuerst über das Symbol neben der Uhr. Deine Chats bleiben.',
      'Starte Zuruf-Setup.exe. Windows warnt dabei, weil die Datei keine Signatur hat.',
      'Wenn du mir vertraust: „Weitere Informationen“, dann „Trotzdem ausführen“. Sonst brich hier ab.',
      'Beim ersten Mal: Gib deinen Namen ein und schick deinem Freund deinen Code.',
      'Er gibt den Code bei sich ein, du nimmst die Anfrage an. Danach könnt ihr euch anrufen.']
  }
];

/* The public build sets this to true as soon as fonts and three.js lie on the own server. */
const OWN_FILES = true;

/* Page #hinweise */
const NOTES = {
  id: 'hinweise', name: 'Hinweise', info: true,
  lead: 'Was du über die Downloads und über deine Daten auf dieser Seite wissen solltest.',
  parts: [
    ['Downloads', [
      'Jarvis, Turtle Tweaks und Zuruf sind kostenlose Hobbyprojekte einer Privatperson. Du bekommst sie so, wie sie sind, ohne Garantie und ohne Support.',
      'Alle können Fehler und Sicherheitslücken enthalten. Du entscheidest selbst, ob du sie herunterlädst und startest, und tust das auf eigene Verantwortung.',
      'Soweit das Gesetz es erlaubt, hafte ich nicht für Schäden, die durch die Dateien entstehen. Für Vorsatz und grobe Fahrlässigkeit gilt das nicht.',
      'Lade die Dateien nur von dieser Seite. Neben jedem Download steht eine Prüfsumme (SHA-256), mit der du erkennst, ob jemand die Datei verändert hat.']],
    ['Jarvis und deine Daten', [
      'Jarvis läuft auf deinem PC. Deine Gespräche, deine Dateien und deinen Google-Schlüssel bekomme ich nie.',
      'Seit Version 22 prüft Jarvis deinen Zugangscode etwa jede Minute im Internet. Dabei gehen der Code, eine unkenntliche Nummer deines PCs, die Version und die Zahl deiner Token an meinen Server. Ich sehe den Namen, den ich dem Code gegeben habe, wann du zuletzt online warst und wie viele Token du am Tag benutzt.',
      'Der Server läuft bei Cloudflare. Cloudflare sieht dabei deine IP-Adresse, ich speichere sie nicht. Lösche ich deinen Code, werden auch die Daten dazu gelöscht.',
      'Einige Funktionen brauchen fremde Dienste. Mit einem Google-Schlüssel verarbeitet Google Gemini deine Gespräche, die Stimme zum Vorlesen kann von Microsoft kommen, die Websuche läuft über Exa, Karten und Wetter kommen von OpenStreetMap und Open-Meteo.',
      'Der Adblocker lädt seine Sperrlisten alle paar Tage von easylist.to. Street View kommt von Google: Öffnest du es, gehen der Ort und deine IP-Adresse an Google.',
      '„Clip das“ speichert die letzten 60 Sekunden von Bild und Ton. Nimm andere Menschen nur auf, wenn sie einverstanden sind.',
      'Gib Jarvis keine Passwörter und prüfe jede Rückfrage, bevor du zustimmst.']],
    ['Zuruf und deine Daten', [
      'Anrufe, Streams und Dateien gehen verschlüsselt und direkt von PC zu PC. Ich betreibe dafür keinen Server und bekomme nichts davon.',
      'Damit sich zwei PCs finden, nutzt Zuruf acht öffentliche Nostr-Server, zum Beispiel nos.lol und relay.primal.net. Sie sehen deine IP-Adresse und verschlüsselte Nachrichten, aber nicht den Inhalt. Texte für Freunde, die offline sind, liegen dort verschlüsselt und sollen nach 30 Tagen gelöscht werden.',
      'Für die direkte Verbindung fragt Zuruf bei Google und Cloudflare nach deiner öffentlichen Adresse. Auch sie sehen dabei deine IP-Adresse, genauso wie dein Freund.',
      'Die GIF-Suche ist aus, bis du einen eigenen Schlüssel von KLIPY einträgst. Danach gehen deine Suchwörter und deine IP-Adresse an KLIPY.',
      'Beim Start und danach alle sechs Stunden fragt Zuruf diese Webseite, ob es eine neue Version gibt. Klickst du auf Aktualisieren, lädt es sie von GitHub. GitHub sieht dabei deine IP-Adresse und deine Zuruf-Version.',
      'Chatverlauf und Dateien liegen nur auf euren PCs. Beim Deinstallieren bleiben sie dort liegen.']],
    ['Diese Webseite und deine Daten', [
      'Die Seite setzt keine Cookies, zählt keine Besucher und speichert nichts auf deinem Gerät. Was du dem kleinen Jarvis hier schreibst, bleibt in deinem Browser.',
      'Sie liegt bei GitHub Pages. GitHub sieht beim Aufruf deine IP-Adresse und kann sie zur Sicherheit speichern.',
      OWN_FILES ? 'Schriften und die 3D-Technik (three.js) liegen auf derselben Seite. Es werden keine weiteren Anbieter geladen.'
        : 'Die Schriften kommen von Google Fonts, die 3D-Technik (three.js) von Cloudflare und jsDelivr. Auch diese Anbieter sehen dabei deine IP-Adresse.',
      'Links zu Roblox, TikTok, YouTube und anderen Seiten öffnen fremde Angebote. Für die sind deren Betreiber verantwortlich.']],
    ['Namen und Lizenzen', [
      'Turtle Tweaks ist kein offizielles Minecraft-Produkt und nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden. Die Mod steht unter der MIT-Lizenz.',
      'Jarvis hat nichts mit Marvel, Disney, Google oder Microsoft zu tun. Auch Roblox, TikTok, YouTube und Discord gehören ihren jeweiligen Inhabern.',
      'Im Jarvis-Installer stecken freie Bibliotheken, zum Beispiel <a href="https://github.com/LibreHardwareMonitor/LibreHardwareMonitor" target="_blank" rel="noopener">LibreHardwareMonitorLib</a> (Mozilla Public License 2.0). Alle Namen, Lizenzen und Quelltexte stehen nach dem Einrichten im Jarvis-Ordner in helper/NOTICE.txt.',
      'Zuruf hat nichts mit Discord zu tun. Darin stecken Electron, Chromium und weitere freie Software. Die Lizenztexte liegen nach dem Installieren im Programmordner, zum Beispiel in THIRD-PARTY.txt.',
      'Beim Einrichten lädt Jarvis weitere freie Programme und Sprachmodelle direkt von ihren Anbietern. Für sie gelten deren eigene Lizenzen, manche erlauben nur private Nutzung.',
      ...(OWN_FILES ? ['Diese Webseite nutzt die Schriften Geist, Pixelify Sans und Unbounded (<a href="fonts/OFL.txt">SIL Open Font License</a>) und three.js (<a href="libs/LICENSE.txt">MIT-Lizenz</a>).'] : [])]]
  ]
};
