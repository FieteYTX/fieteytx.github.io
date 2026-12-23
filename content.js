/* ---------- Content: edit texts and categories here ---------- */
const CATS = [
  {
    id: 'jarvis', nav: 'Jarvis', name: 'Jarvis',
    c: ['#170305', '#a32608', '#ffb02e'], a: '#ff7d3b', on: '#250602',
    short: 'Mein eigener KI-Assistent für Windows. Er hört auf „Hey Jarvis“, spricht mit mir und bedient den PC.',
    lead: 'Mein eigener KI-Assistent für Windows. Ich sage „Hey Jarvis“, und er antwortet, sucht, baut und klickt für mich.',
    facts: [['System', 'Windows'], ['KI auf dem PC', 'Qwen über Ollama'], ['Live-Gespräch', 'Gemini']],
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
    facts: [['Version', '0.12.0-beta.8'], ['Minecraft', '1.21.11'], ['Braucht', 'Fabric und Fabric API'], ['Java', '21 oder neuer']],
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
        ['Turtle Spotify', 'Zeigt, welches Lied gerade läuft.']]]
    ]
  },
  {
    id: 'spiele', nav: 'Spiele', name: 'Spiele',
    c: ['#10031f', '#7a0f6b', '#ffcf33'], a: '#ff6aa6', on: '#27020f',
    short: 'Meine Roblox-Spiele: Böller zünden in KRAWUMM! und Pommes anbauen in Papa Frita. Dazu ein Spiel für den Browser.',
    lead: 'Meine Roblox-Spiele und ein Tower Defense für den Browser. Alle selbst gebaut.',
    facts: [['Roblox', 'KRAWUMM! und Papa Frita'], ['Browser', 'Papa Fritas TD']],
    parts: [
      ['KRAWUMM! Böller Simulator', [
        ['100 Böller', 'Kaufen, hinstellen, anzünden und Geld verdienen.'],
        ['Alles geht kaputt', 'Krater im Boden, Häuser stürzen ein.'],
        ['Tag und Nacht', 'Um Mitternacht gibt es doppeltes Geld.'],
        ['Spielen', '', 'Auf Roblox öffnen', 'https://www.roblox.com/games/134301529490622']]],
      ['Papa Frita', [
        ['Pommes anbauen', 'Mit 3 Dollar starten, pflanzen, ernten und verkaufen.'],
        ['19 Sorten', 'Von Papa Frita über Ice und Lava bis Hacker.'],
        ['Pets aus Eiern', '10 Eierstufen mit je 5 Tieren, die beim Gärtnern helfen.'],
        ['Tag und Nacht', 'Nachts können andere Früchte klauen.'],
        ['Wächst weiter', 'Der Garten wächst, auch wenn man nicht spielt.']]],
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

/* Downloads of the public website: {cat, name, version, note, link, size, created}. Inside Claude the list comes from the page's database. */
const DOWNLOADS = [];
