# Code Week 2026: LED & Ampel

Editierbarer Arbeitsplan für den 90-minütigen MakerLab-Workshop am 16. Oktober 2026, 14:30–16:00 Uhr, Gymnasium Petrinum in Recklinghausen. Änderungen an Ablauf, Pinbelegung und Gestaltung können hier festgehalten werden.

## Lernziel

Die Teilnehmenden lernen in kleinen Erfolgen, digitale Ausgänge zu steuern: eine LED einschalten, dieselbe LED blinken lassen, zwei LEDs abwechselnd blinken lassen und zum Schluss ein dreifarbiges Ampelmodul schalten. In der letzten Aufgabe recherchieren die Teilnehmenden online Ampelphasen, halten Quellen fest und programmieren den Ablauf selbst. Die Website erklärt kurz den Code und zeigt zu jeder Aufgabe einen eigenen Steckplan.

## Ablauf

| Station | Aufgabe | Richtzeit |
| --- | --- | ---: |
| 1 | Board wählen und Mission ansehen | 4 min |
| 2 | Material kennenlernen | 5 min |
| 3 | Arduino IDE und USB-Port öffnen | 6 min |
| 4 | Eine LED dauerhaft einschalten | 9 min |
| 5 | Eine LED blinken lassen | 9 min |
| 6 | Zwei LEDs abwechselnd blinken lassen | 14 min |
| 7 | Ampelmodul anschließen | 10 min |
| 8 | Ampelablauf programmieren | 18 min |
| 9 | Ampel online recherchieren und Ablauf selbst programmieren | 10 min |
| 10 | Ergebnis zeigen und ausprobieren | 5 min |

Die letzte Programmieraufgabe führt ins Internet: Die Teilnehmenden recherchieren Ampelphasen anhand des vorgegebenen Videos, halten sie in einer direkt ausfüllbaren Tabelle fest und programmieren den Ablauf selbst. Die Phaseneingaben werden im Browser gespeichert. Die Fortschrittsleiste zeigt erledigte Stationen. Der Stand wird im jeweiligen Browser gespeichert. Die Website wird für das Arduino UNO R4 WiFi erstellt. Alle vorhandenen Steckpläne bleiben unverändert; angepasst werden nur Code und dazugehörige Texte.

## Stil und Bedienung

- Fröhliche Code-Week-Farben, kräftiges Blau und Gelb, Cyan und Pink als Akzente.
- Die vorhandenen Steckpläne unverändert verwenden.
- Der Ampelplan zeigt die beschrifteten Anschlüsse R, Y, G und GND; Code und Erklärung richten sich nach diesen Anschlüssen.
- Jedes Codefeld zeigt nur Pin-Deklarationen, `setup()` und eine leere oder kommentierte `loop()`-Grundstruktur. Die Teilnehmenden ergänzen die Befehle selbst; „Lösung anzeigen“ enthält den vollständigen Sketch.
- Kurze Arbeitsanweisungen, Code zum Kopieren und knappe Erklärungen zu `pinMode`, `digitalWrite`, `delay` und `loop`.
- Keine vom Nutzer bereitgestellten Fotos auf der Website. Nur selbst gezeichnete Vektorgrafiken und eine dekorative Cartoon-Illustration.
- Responsive für Laptop und Handy, ohne Anmeldung; teilbar per öffentlichem Link und QR-Code.

## Hardwarestand

Aus den bereitgestellten Referenzfotos lässt sich das Arduino als **UNO R4 WiFi** erkennen; auf dem Modul stehen die Anschlüsse **G, Y, R, GND**. Nutzerfotos bleiben ausschließlich Referenz und werden nicht veröffentlicht.

### Vorgeschlagene Anschlüsse für die Arduino-Fassung

- Einzel-LED: D8 → Vorwiderstand → Anode (langes Bein); Kathode (kurzes Bein) → GND.
- Zwei LEDs: wie oben an D8 und D9, jede LED mit eigenem Vorwiderstand; gemeinsame Rückleitung zu GND.
- Ampel: R → D9, Y → D8, G → D7, GND → GND.

Der Widerstandswert ist anhand der gelieferten Nahaufnahme nicht sicher lesbar. Die Zeichnung nennt ihn deshalb nur **Vorwiderstand aus dem Set**. Die Ampelbelegung folgt den sichtbaren Modulaufdrucken und ist noch nicht elektrisch am echten Aufbau geprüft. Vor dem Workshop sind Widerstandswert, Modulversorgung, Aktivlogik und alle vier Ampelverbindungen am Material zu prüfen.

## Abnahme und offene Punkte

- [x] Reihenfolge: LED an → LED blinkt → zwei LEDs im Wechsel → Ampel
- [x] Code-Grundlagen und editierbare Gerüste: Die Teilnehmenden schreiben die Befehle selbst
- [x] Eigene Abschlussaufgabe: online Ampelphasen recherchieren, notieren und den Ablauf selbst programmieren
- [x] Den gesamten Website-Code auf Fehler und widersprüchliche Angaben prüfen; D8/D9-Verdrahtung und Codevorlagen angeglichen
- [x] Fertige Code-Lösungen nur bei den Code-Aufgaben hinter „Lösung anzeigen“ anbieten
- [x] Das gewünschte YouTube-Short für die Ampelrecherche direkt verlinken und Quellenformular entfernen
- [x] Advanced-Modus mit Geheimcode `LICHTER-LOS`, Kreuzungsaufgabe mit zweiter Ampel und kurzer Freischaltanimation ergänzen; keine Anschlussbelegung oder Steckpläne für die zweite Ampel erfinden
- [x] Den ESP32-Teil vollständig aus der Website entfernen
- [x] Alle Codefelder auf Grundstrukturen ohne fertige Befehlsfolgen umstellen; vollständige Lösungen für alle Code-Aufgaben ergänzen
- [x] Vorhandene Steckpläne unverändert beibehalten; keine neuen Pläne erstellt
- [x] Nutzerfotos aus dem öffentlichen Website-Paket entfernt
- [ ] Widerstandswert, Ampelmodul, Aktivlogik, Verkabelung und Ablauf am echten Arduino-Aufbau prüfen
- [ ] Bedienung, gespeicherten Fortschritt und Darstellung auf Handy/Laptop final prüfen

## Veröffentlichung

Öffentlicher Entwurfslink: https://codeweek-recklinghausen-led-ampel.syrupypetal3.chatgpt.site

