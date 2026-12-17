# linux-raum-l4x9k1

Ein ruhiger, offen zugänglicher Einstiegsraum rund um den **Linux-Kernel** und die großen **Linux-Distributionen** – aufgebaut nach dem **Low-to-High-Prinzip** (vom gemeinsamen Kern zu den Entwicklungslinien und Abhängigkeiten) und gedacht für gemeinsames Lernen und Nachschlagen ohne Ablenkung.

## Leitgedanken

* **Low-to-High-Einstieg:** Statt sofort in unzählige Einzelheiten abzutauchen, beginnt der Raum beim gemeinsamen Linux-Kernel (`kernel.org`) und zeigt visuell, wie die großen Distributionsfamilien (Debian, Red Hat / Fedora, Arch Linux sowie eigenständige Linien) aufeinander aufbauen.
* **Ruhe statt Lärm:** Statische Auslieferung ohne JavaScript, ohne Tracking-Skripte und ohne eigene Cookies.
* **Open Source & Nachvollziehbarkeit:** Quellen, Raum-Metadaten (`raum.meta.json`), Markdown-Quelltexte (`source/`) und das statische Ergebnis (`build/`) liegen offen im Repository.

## Struktur des Raums (`l4x9k1`)

* `raum.meta.json` – Raum-Konfiguration und Betriebsmetadaten
* `source/linux-kernel-baum.md` – Inhaltlicher Einstieg und Stammbaum-Übersicht
* `build/index.html` – Eigenständige statische Seite mit responsivem SVG-Stammbaum
* `build/impressum.html` – Anbieterkennzeichnung gemäß § 5 DDG
* `wrangler.jsonc` – Konfiguration für den automatischen Build und die Auslieferung über Cloudflare

## Betrieb & Kontakt

* **Projektkonto:** `nexus.genesis.it@gmail.com`
* **Verantwortlich:** Steve Liebschwager, Neuer Weg 1, 38327 Semmenstedt
