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

Die letzte Programmieraufgabe führt ins Internet: Die Teilnehmenden halten ihre Quellen und recherchierten Ampelphasen in einer direkt ausfüllbaren Tabelle fest und programmieren den Ablauf selbst, statt einen vorgegebenen Ablauf zu übernehmen. Die Eingaben werden im Browser gespeichert. Die Fortschrittsleiste zeigt erledigte Stationen. Der Stand wird pro Board getrennt im jeweiligen Browser gespeichert. Arduino UNO R4 WiFi und klassisches ESP32-DevKit haben eigene Codes und Steckpläne.

## Stil und Bedienung

- Fröhliche Code-Week-Farben, kräftiges Blau und Gelb, Cyan und Pink als Akzente.
- Eigene SVG-Steckpläne: Das Arduino liegt unter dem Breadboard; das ESP32-DevKit steckt quer über dem Mittelkanal des Breadboards.
- Zu jeder praktischen Aufgabe ein eigener Plan; der Ampelplan beschriftet R, Y, G und GND.
- Kurze Arbeitsanweisungen, Code zum Kopieren und knappe Erklärungen zu `pinMode`, `digitalWrite`, `delay` und `loop`.
- Keine vom Nutzer bereitgestellten Fotos auf der Website. Nur selbst gezeichnete Vektorgrafiken und eine dekorative Cartoon-Illustration.
- Responsive für Laptop und Handy, ohne Anmeldung; teilbar per öffentlichem Link und QR-Code.

## Hardwarestand

Aus den bereitgestellten Referenzfotos lässt sich das Arduino als **UNO R4 WiFi** erkennen; auf dem Modul stehen die Anschlüsse **G, Y, R, GND**. Das genaue ESP32-Modell ist nicht bestätigt. Der ESP32-Plan zeigt daher als Vorlage ein klassisches **ESP32-DevKit mit ESP32-WROOM-32**. Nutzerfotos bleiben ausschließlich Referenz und werden nicht veröffentlicht.

### Vorgeschlagene Anschlüsse für die Arduino-Fassung

- Einzel-LED: D8 → Vorwiderstand → Anode (langes Bein); Kathode (kurzes Bein) → GND.
- Zwei LEDs: wie oben an D8 und D9, jede LED mit eigenem Vorwiderstand; gemeinsame Rückleitung zu GND.
- Ampel: R → D2, Y → D3, G → D4, GND → GND.

Der Widerstandswert ist anhand der gelieferten Nahaufnahme nicht sicher lesbar. Die Zeichnung nennt ihn deshalb nur **Vorwiderstand aus dem Set**. Die Ampelbelegung folgt den sichtbaren Modulaufdrucken und ist noch nicht elektrisch am echten Aufbau geprüft. Keine physische Abnahme der LED, des Ampelmoduls oder eines ESP32 wurde behauptet. Vor dem Workshop sind Widerstandswert, Modulspannung, Aktivlogik und alle vier Ampelverbindungen am Material zu prüfen.

### ESP32-Vorlage

- Einzel-LED: GPIO18 → Vorwiderstand → Anode; Kathode → GND.
- Zwei LEDs: GPIO18 und GPIO19, jeweils mit eigenem Vorwiderstand; beide Kathoden → GND.
- Ampelmodul: R → GPIO18, Y → GPIO19, G → GPIO21, GND → GND.
- Das ESP32-WROOM-32 arbeitet mit 3,3-V-Logik. Keine 5-V-Signale an GPIOs anlegen.
- Das DevKit ist quer über den Breadboard-Mittelkanal gezeichnet. Pinpositionen können je nach ESP32-Board abweichen; Beschriftung am echten Board prüfen. Das Ampelmodul erst anschließen, wenn 3,3-V-Kompatibilität, Versorgung und Aktivlogik bestätigt sind.

## Abnahme und offene Punkte

- [x] Reihenfolge: LED an → LED blinkt → zwei LEDs im Wechsel → Ampel
- [x] Code-Grundlagen und editierbare Gerüste: Die Teilnehmenden schreiben die Befehle selbst
- [x] Eigene Abschlussaufgabe: online Ampelphasen recherchieren, Quellen eintragen und den Ablauf selbst programmieren
- [x] Je Projekt ein eigener beschrifteter Cartoon-Steckplan
- [x] Nutzerfotos aus dem öffentlichen Website-Paket entfernt
- [ ] Schaltungen und Ampelcode mit dem echten UNO R4 WiFi und Modul nachbauen
- [ ] Widerstandswert und Ampel-Aktivlogik am Material bestätigen
- [x] Generische ESP32-DevKit-Pläne und Code für LEDs und Ampel ergänzt
- [ ] ESP32-Modell und GPIO-Beschriftung am Material bestätigen
- [ ] Ampelmodul und Aktivlogik auf 3,3-V-Kompatibilität prüfen
- [ ] Bedienung, gespeicherten Fortschritt und Darstellung auf Handy/Laptop final prüfen

## Veröffentlichung

Öffentlicher Entwurfslink: https://codeweek-recklinghausen-led-ampel.syrupypetal3.chatgpt.site

