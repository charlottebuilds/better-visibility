# Kostenlose Übersetzung mit DeepL auf der Live-Seite

## Ziel
Artikel und Seitentexte werden auf better-visibility.com über DeepL API Free übersetzt (bis 500.000 Zeichen im Monat kostenlos). In der Vorschau läuft weiter die Lovable-KI.

## Ablauf für Charlotte
1. Kostenloses Konto „DeepL API Free“ anlegen (nicht DeepL Pro) und den Schlüssel unter Konto → API-Schlüssel kopieren.
2. In Cloudflare beim Worker „better-visibility“ unter Settings → Variables and Secrets ein Secret `DEEPL_API_KEY` anlegen.
3. Neuen Stand auf Cloudflare veröffentlichen.

## Verhalten
- Reihenfolge der Dienste: Lovable-KI (Vorschau), dann DeepL, dann OpenAI (falls hinterlegt).
- Die bestehenden Prüfungen bleiben unverändert: Eine unvollständige oder fehlerhafte Übersetzung wird nie gespeichert, und veröffentlichte Versionen werden nie überschrieben.
- Fachbegriffe und Markennamen (SEO, GEO, E-E-A-T, Better Visibility, Google, ChatGPT …) bleiben unübersetzt.
- Die KI-Optimierung (SEO/GEO-Tipps) kann DeepL nicht übernehmen. Sie bleibt in der Vorschau verfügbar, live nur mit OpenAI-Schlüssel. Live erscheint dazu ein klarer Hinweis.
- Ist das Gratis-Kontingent aufgebraucht, erscheint die Meldung „DeepL-Kontingent für diesen Monat aufgebraucht“.

## Technische Details
- Neu: `src/lib/deepl.server.ts` – Aufruf von `https://api-free.deepl.com/v2/translate` (bei Schlüsseln ohne `:fx` die Pro-URL `api.deepl.com`), Header `Authorization: DeepL-Auth-Key …`, `source_lang=DE`, `target_lang=EN-US` bzw. `ES`, `formality=prefer_more` für ES, `tag_handling=html` für den Inhalt. Mehrere Texte gehen gebündelt in einer Anfrage. Fehlercodes: 456 → Kontingent aufgebraucht, 429 → später erneut versuchen, 403 → Schlüssel ungültig.
- Fachbegriffe werden vor dem Senden durch `<span translate="no">` (HTML) bzw. Platzhalter (Klartext) geschützt und danach wiederhergestellt.
- `src/lib/cms/translate.server.ts`: `generateTranslation` nutzt DeepL, wenn kein Lovable-Schlüssel vorhanden ist. Titel, Auszug, Meta-Felder, Alt-Text und HTML-Inhalt gehen gebündelt an DeepL. Der Slug wird lokal per Slugify aus dem übersetzten Titel gebaut (a–z, 0–9, Bindestriche, max. 80 Zeichen). Meta-Titel und Meta-Beschreibung werden an Wortgrenzen auf 60/155 Zeichen gekürzt. Danach läuft die bestehende Validierung aus `translate-html.ts` (Struktur, Attribute, Zahlen) und anschließend `cms_apply_translation`.
- `src/lib/site-texts/translate.server.ts`: DeepL-Weg mit gebündelten Texten. `\n` wird vor dem Senden durch `<br>` ersetzt und danach zurückgewandelt. Die bestehende Prüfung „jeder Pfad genau einmal“ bleibt.
- `src/lib/ai-model.server.ts` bleibt für Lovable/OpenAI zuständig. Eine kleine Funktion `translationBackend()` wählt `lovable | deepl | openai | none`.
- Tests in `src/test/`: Slugify, Kürzen der Meta-Felder, Schutz und Wiederherstellung der Fachbegriffe, Zuordnung der DeepL-Antworten zu den Feldern (mit gemocktem fetch), Fehlercode 456 → passende Meldung.
- AGENTS.md: Regel zur Reihenfolge der Übersetzungsdienste.
