# Quiet Channel — tlačová stránka

Samostatný statický web v slovenčine. Obsahuje tlačovú správu, pôvodnú úvodnú sekvenciu hry ako trailer, všetkých sedem dodaných aktuálnych screenshotov, informácie o hre, tím, kontakt a návrh sprievodného e-mailu.

## Otvorenie

Otvorte `index.html` v prehliadači. Nie je potrebný Node.js, npm ani zostavenie projektu. Pre plné otestovanie sťahovania a galérie je vhodný lokálny HTTP server; samotný web, galéria a video fungujú aj zo súboru.

## GitHub Pages

1. Vytvorte samostatný GitHub repozitár pre tento web, bez Unity projektu.
2. Nahrajte **obsah tejto zložky** do koreňa repozitára. `index.html`, `styles.css`, `script.js`, priečinky `assets` a `press` musia zostať spolu. Zachovajte aj `.nojekyll`.
3. V nastaveniach repozitára zapnite GitHub Pages pre hlavnú vetvu a koreňový priečinok. Web nevyžaduje build ani vlastnú doménu.
4. Sprievodný e-mail pre zadanie zostáva v `press/Sprievodny_email_SK.txt`. Pred odoslaním doplňte adresu publikovanej stránky. Na webe sa nezobrazuje.

Všetky lokálne cesty sú relatívne, takže web funguje aj v podpriečinku GitHub Pages. Nie sú potrebné API kľúče, analytika ani externé fonty. Web sám nič neposiela a nevytvára účty.

## Pred odovzdaním a publikovaním

- Text vychádza z dodanej tlačovej správy. Webová galéria obsahuje iba sedem nových priložených screenshotov; staršie obrázky z Wordu sa nepoužívajú.
- Kontaktný e-mail `shushpan1@ucm.sk` je na tejto verejnej tlačovej stránke zámerne uvedený ako kontakt pre médiá.

## Médiá

- `assets/video/quiet-channel-trailer.mp4`: pôvodný `OpenCutScene.mp4`, ku ktorému bola pridaná skladba `night_shift.mp3` tak, ako je priradená k úvodu v scéne MainMenu. Hlasitosť 70 %, video bez zmeny obrazovej stopy, MP4 H.264 + AAC, optimalizované pre postupné prehrávanie.
- `assets/images/`: sedem screenshotov dodaných 7. decembra 2026, ikona pošty a avatar z projektu; poster je záber z traileru.
- `press/Quiet_Channel_Screenshots.zip`: všetkých sedem screenshotov v pôvodnom rozlíšení.
- `press/Sprievodny_email_SK.txt`: samostatný návrh e-mailu pre zadanie.

Tlačová správa neoznamuje dokončené vydanie: projekt je označený ako vo vývoji a odkazuje na existujúcu Windows verziu na itch.io. Dátum prípravy pôvodnej stránky je 7. december 2026; viditeľný dátum bol pri úprave odstránený.

Obsah a vizuály: tím Quiet Channel. Tento priečinok je oddelený od herných scén a nemení správanie Unity projektu.

Oficiálny postup zapnutia GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Aktualizácia 8. decembra 2026: zjednodušený text, nová citácia dodaná autorkou, foto tímu a upravené kompetencie. Galéria je bez podpisov a filtrov; kontaktný blok neobsahuje tlačidlá.
