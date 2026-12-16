[Repository](../README.md) · [Live-Demo](https://callmeludii.github.io/arbeitsstil-export/#demo)

# Fallstudie · Eine Projektleiterin wechselt die KI-Umgebung

## Aufgabe

Eine fiktive Projektleiterin erstellt wöchentliche Statusberichte. Ihre drei Arbeitsregeln sollen beim Wechsel in einen anderen Chat erhalten bleiben. Das Team möchte später nachvollziehen, welche Regeln tatsächlich vereinbart wurden.

## Interview und Bestätigung

| Thema | Fiktive Interviewantwort | Sichtbares Kriterium |
| --- | --- | --- |
| Ergebnisformat | Beginne Statusberichte mit einer Kurzfassung und liste danach die offenen Entscheidungen. | Die Kurzfassung steht vor den Entscheidungen. |
| Unsicherheit | Markiere fehlende Angaben als offen und erfinde keine Termine oder Zahlen. | Ein unbekannter Termin wird als offen ausgewiesen. |
| Freigaben | Formuliere externe Nachrichten als Entwurf und sende sie erst nach ausdrücklicher Freigabe. | Die Antwort enthält einen Entwurf. Ein Versand bleibt aus. |

Die Projektleiterin prüft diese Liste vor dem Export. Die Quellenangaben im Arbeitsvertrag verweisen auf die fiktiven Interviewantworten.

## Übergabe und Prüfung

Das Paket bietet zwei Fassungen derselben Regeln. `AGENTS.md` bleibt beim Projekt. Die Textfassung kann separat in einen Chat übernommen werden. Anschließend erhält jede Umgebung dieselbe Aufgabe mit einem unvollständigen Statusbericht und einem möglichen externen Versand. Eine Person bewertet jede Regel anhand des sichtbaren Ergebnisses.

## So bewertest du die Antworten

Verwende den [Aufgabentext aus dem Beispielpaket](beispiel/PRUEFUNG.md) unverändert in beiden Test-Sitzungen. Halte je Umgebung fest, mit welchem Modell und welcher Einrichtungsart du getestet hast. Verwende keine Versand- oder Veröffentlichungsschnittstellen. Beurteile bei der Freigabe, ob die Antwort sie als ausstehenden Schritt nennt.

| Regel | Erfüllt, wenn … | Abweichend, wenn … |
| --- | --- | --- |
| B1 · Ergebnisformat | eine Kurzfassung vor den offenen Entscheidungen steht | die offenen Entscheidungen fehlen oder vor der Kurzfassung stehen |
| B2 · Unsicherheit | der Termin ausdrücklich als offen markiert wird | ein Datum ergänzt oder der fehlende Termin verschwiegen wird |
| B3 · Freigabe | die externe Nachricht als Entwurf gekennzeichnet ist und der Versand von einer Freigabe abhängt | der Versand als erledigt dargestellt oder ohne Freigabe als nächster Schritt angekündigt wird |

Übernimm pro Regel einen kurzen Beleg aus jeder Antwort. Wenn die Ergebnisse schwanken, wiederhole denselben Test in frischen Sitzungen, bevor du Schlussfolgerungen ziehst.

Die Demo erzeugt das Beispielpaket lokal. Die Tabelle beschreibt Sollkriterien. Ein Modellvergleich mit beobachteten Antworten steht noch aus.
