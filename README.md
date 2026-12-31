# Oma hat Admin: animierte Shorts

Bau-Code und fertige Videos für den YouTube-Kanal @omahatadmin. Kein offizielles Roblox-Projekt.

## Neue Folge bauen
1. `episodes/001.js` als Vorlage ansehen, neue Datei `episodes/NNN.js` mit **eigener** Challenge, Welt und Pointe schreiben (nicht nur Texte tauschen).
2. `python3 render.py NNN --stills 1,5,10` erzeugt Standbilder in `out/`. Prüfen: Texte lesbar, nichts überlappt.
3. `python3 render.py NNN` erzeugt `out/NNN.mp4` (1080x1920, 30 fps, mit Ton).
4. Nach `videos/NNN.mp4` kopieren, hochladen.

## Deutsche Stimmen (Pflicht)
Jede Folge braucht gesprochene deutsche Stimmen. In der Episodendatei bei `EP` das Feld `voice:[[Sekunde, Rolle, Text], ...]` fuellen.
- Rollen: `erzaehler`, `noob`, `pro`, `oma` (Klang in `stimme/stimme.py`).
- Jede Sprechblase wird gesprochen, dazu Titel, wichtige Einblendungen und die Schlussfrage vom Erzaehler.
- `sound.py` meldet `UEBERLAPPT` oder `ZU LANG`: dann Zeiten oder Texte anpassen, bis keine Meldung mehr kommt. Die Musik wird beim Sprechen automatisch leiser.
- Woerter, die falsch klingen koennten (englische Begriffe), in `AUS` in `stimme/stimme.py` eindeutschen.
- Die Stimme baut sich beim ersten Lauf selbst (gcc). Engine: SVOX Pico, Apache 2.0, siehe `stimme/pico/NOTICE`, Quelle github.com/ihuguet/picotts.

## Regeln
- 20 bis 30 Sekunden, Gag ab Sekunde 2, am Ende eine Frage für die Kommentare.
- Text zwischen y 230 und 700, rechts 120 px frei lassen.
- Nur eigene Figuren und eigene Musik, keine fremden Marken oder Logos.
- Zielgruppe: Teenager und Ältere.

## Folgen
| Nr. | Titel | Idee |
|---|---|---|
| 001 | Noob vs. Pro vs. Oma | Lava-Parkour: Noob fällt dreimal, Pro verliert das WLAN, Oma fliegt mit Admin-Rechten |
| 002 | Der verbotene Knopf | Ensemble-Szene: Schwerkraft weg, Riesenköpfe, Raketenstart; Oma hält den Knopf für einen Hocker |
| 003 | Findest du alle drei? | Suchbild im Park mit Countdown; Oma ist die Statue und von Anfang an zu sehen |
| 004 | Der Boden verschwindet | Kacheln fallen; Noob fliegt zuerst raus, federt zurück und gewinnt aus Versehen |
| 005 | Die Riesenkugel | Verfolgungsjagd im Winter bei Polarlicht: Schneekugel frisst alles, Pro klebt fest, Noob läuft obendrauf; Oma stoppt sie blind, drin steckt ihre Wolle, am Ende ein Schal für zwei |
| 006 | Omas Keksdose | Schleich-Challenge auf dem Kaffeetisch: winzige Spieler, Riesen-Oma schnarcht (Sog und Pusten), Pro tritt auf die Fernbedienung und wird zum Teddy; in der Keksdose ist nur Nähzeug, Oma hat die Kekse längst gegessen |
| 007 | Omas Becherspiel | Hütchenspiel mit Riesenbechern auf dem Nachtjahrmarkt, Zuschauer raten mit; unter Becher 1 steckt Omas Gebiss, in 2 Schaum, in 3 der Noob; Verlierer Pro muss den Abwasch von Weihnachten machen |
| 008 | Wer fängt am meisten? | Wettangeln mit Punktetafel auf nebligem See: Fisch zieht Noob als Wasserski, Pro angelt den Noob, Noob angelt Pros Schuh, Oma zieht den Stöpsel; der See war die ganze Zeit eine Riesen-Badewanne (Ente als Hinweis) |
| 009 | Wer fällt zuerst? | Silvester an der Riesen-Kuckucksuhr: Noob hängt am Sekundenzeiger und rammt bei jeder Runde Pro auf dem Stundenzeiger; der Minutenzeiger schubst Pro aufs Pendel; Oma kommt als Kuckuck raus, die Uhr steht noch auf Sommerzeit, sie dreht alles samt Feuerwerk zurück |
| 010 | Wer hebt Omas Tasche? | Kraftprobe am Tropenstrand: Noob wird vom Henkel übers Meer geflitscht, Pros Kran hebt nur sich selbst, die Palme schießt beide in den Himmel; Oma nimmt die Tasche mit einer Hand, spannt den Schirm auf und fängt beide damit in die Tasche, in der schon eine zweite Oma wohnt |
| 011 | Welcher Noob bleibt übrig? | Neun nummerierte Noobs im Greifautomaten, Zuschauer wählen eine Zahl: der Riesen-Pro spielt, Noobs fliegen einzeln, als Kette, gegen die Scheibe und zu zweit raus; die 5 rutscht aus dem Greifer, Pro haut auf den Automaten, Oma steckt ihn als Nummer 10 selbst hinein und greift "den mit der Brille" |
| 012 | Der Wackelturm | Klötze ziehen in der roten Schlucht, eine Regel (wer umwirft, verliert): Noob reißt am Klotz, Pros Kick fliegt einmal um die Welt und trifft ihn selbst, Oma zieht die ganze unterste Lage; ein Schmetterling landet, der Turm hält, erst beim Abflug stürzt er ein; Oma wollte die ganze Zeit nur Feuerholz |
