# Arbeitsstil-Export

**Ein KI-Arbeitsstil, den du mitnehmen und prüfen kannst.**

Wenn ein Projekt in eine andere KI-Umgebung wechselt, gehen oft kleine, wichtige Absprachen verloren. Arbeitsstil-Export macht solche Regeln explizit und bündelt sie als `AGENTS.md`, Chat-Prompt, Arbeitsvertrag, Anleitung und Prüffälle.

[Browser-Demo](https://callmeludii.github.io/arbeitsstil-export/#demo) · [Skill-Datei](skills/arbeitsstil-export/SKILL.md) · [Fallstudie](docs/fallstudie.md) · [Fiktives Beispielpaket](docs/beispiel/)

![Projektbanner Arbeitsstil-Export](docs/assets/banner.jpg)

## Einblick in die Live-Demo

[![Bestätigte Interviewregeln und daraus erzeugte AGENTS.md im Browser](docs/assets/arbeitsstil-paket.jpg)](https://callmeludii.github.io/arbeitsstil-export/#demo)

## Mein Beitrag

Ich habe die Interviewfragen, die Bestätigung der Regelliste und die Ausgabeformate zu einer wiederverwendbaren Methode gebündelt. Die Demo zeigt, wie daraus ein Paket für ein Testprojekt entsteht. Der ZIP-Export wurde getestet. Wie zwei Modelle die Regeln anwenden, lässt sich mit der enthaltenen Prüfanleitung vergleichen.

## Direkt ausprobieren

1. Lade in der Browser-Demo das Beispiel einer fiktiven Projektleiterin oder trage eigene, unvertrauliche Regeln ein.
2. Prüfe den Entwurf und bestätige die Regelliste.
3. Lade das ZIP-Paket herunter. Die Prüfanleitung enthält dieselbe Aufgabe für zwei KI-Umgebungen und Kriterien für die Auswertung.

Die Demo nutzt Textvorlagen und verarbeitet die Eingaben ausschließlich im aktuellen Browser-Tab. Sie ruft kein Modell auf. Der Skill führt das Interview in deiner KI-Umgebung und kann zusätzlich ausdrücklich benanntes Material als Beleg verwenden.

## Vom Beispiel zum eigenen Test

| Wenn du … | Nimm … | Was du danach hast |
| --- | --- | --- |
| den Export kennenlernen willst | die [Browser-Demo](https://callmeludii.github.io/arbeitsstil-export/#demo) | Vorschau und ZIP mit fünf Dateien |
| die Dateien vorab prüfen willst | das [fiktive Beispielpaket](docs/beispiel/) | direkt lesbare Projektanweisungen, Chat-Prompt und Prüffälle aus demselben Interview |
| Regeln für ein eigenes Projekt formulieren willst | den [Skill](skills/arbeitsstil-export/SKILL.md) oder den [Chat-Prompt](PROMPT.md) | eine Regelliste zur Bestätigung vor der Übergabe |
| zwei KI-Umgebungen vergleichen willst | die [Prüfaufgabe](docs/beispiel/PRUEFUNG.md) und die [Auswertungskriterien](docs/fallstudie.md#so-bewertest-du-die-antworten) | pro Regel eine Bewertung und einen Beleg aus beiden Antworten |

Wenn du eine Regel in der Demo änderst, musst du die Liste erneut prüfen und bestätigen. Das nächste ZIP enthält die danach bestätigte Fassung.

## Skill oder Chat-Prompt verwenden

- **Ohne Skill-Installation:** Öffne [PROMPT.md](PROMPT.md) und füge ihn in einen Chat ein.
- **Mit Codex im eigenen Projekt:** Kopiere den Ordner [`skills/arbeitsstil-export`](skills/arbeitsstil-export) nach `.agents/skills/` im Zielprojekt. Starte eine neue Sitzung und bitte um „Arbeitsstil per Interview exportieren“. [Codex-Dokumentation zu projektlokalen Skills](https://developers.openai.com/blog/skills-agents-sdk)
- **Mit dem fertigen Paket:** Nutze `AGENTS.md` in einem dafür vorgesehenen Testprojekt oder füge `system-prompt.txt` als Arbeitsanweisung in einen neuen Chat ein. Gleiche die Arbeitsregeln mit bestehenden Anweisungen des Zielprojekts ab.

## Was im Paket steckt

| Datei | Zweck |
| --- | --- |
| `AGENTS.md` | Bestätigte Arbeitsregeln als Projektanweisungen |
| `system-prompt.txt` | Dieselben Regeln für einen neuen Chat |
| `Arbeitsvertrag.md` | Geltungsbereich und kurzer Beleg zu jeder Regel |
| `EINRICHTUNG.md` | Einstieg für die jeweiligen Zielumgebungen |
| `PRUEFUNG.md` | Einheitliche Testaufgabe mit Kriterien für zwei Umgebungen |

Die Regeln sind überprüfbare Präferenzen. Wie gut ein Modell ihnen folgt, muss im jeweiligen Zielsystem geprüft werden.
