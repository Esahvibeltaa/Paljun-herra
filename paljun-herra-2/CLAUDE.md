# Paljun Herra 2 Paluu of drunken master – työohjeet

Jatko-osa Paljun herralle. Pohjana ykkösosan taistelumekaniikka, retrografiikka ja koodaussäännöt.
Suunnitelma: `SUUNNITELMA.md`.

## Pysyvät säännöt (noudatetaan aina)

1. **Optimoi tehdessä.**
   - ei turhaa työtä joka kehyksellä (välimuisti hitaasti muuttuville kerroksille, mittauksille ja laskennalle)
   - ei kankaiden, liukuvärien tai muiden olioiden luontia silmukoissa, jos ne voi luoda kerran
   - raskaat muutokset mitataan (ms/kehys) ennen ja jälkeen
   - apukankaat ovat prosessorilla (keskitetty getContext-asetus, `willReadFrequently`), vain pääkangas `#c` näytönohjaimella
   - ääniparametrit muutetaan `setAP`-funktiolla, ei `.value`/`setTargetAtTime` suoraan eikä joka kehys
   - kehysnopeus mitataan pelissä Shift+F-mittarilla (`FPSM`, `fpsMeter`)
2. **Koodaa hyvän tavan mukaisesti.**
   - ei kopioitua koodia: toistuva logiikka yhteiseen funktioon
   - kuvaavat nimet ja lyhyt kommentti ei-ilmeisille ratkaisuille
   - mitatut tai säädettävät arvot nimettyihin vakioihin/taulukoihin
   - tekstit rivitetään yhteisillä apufunktioilla (`wrapLines`, `drawMsg`, `sbub`, `box3`)
3. **Grafiikan reunat ja syvyys:** pinnat (ikkunat, lasi, näyteikkunat, julkisivut) eivät koskaan pääty tyhjään tai katkea terävästi. Reunaan piirretään aina ohut seinä, pilari, kehys tai muu objekti. Taustakerrokset piirretään kokonaisina (ei leikattuja puolikkaita taloja), tekstit omalle taululleen (`labelBoard`) ja kirkkaat pinnat pidetään himmeinä, jottei hehku liimaa niitä. Rakennuksiin pientä syvyyttä (räystäsvarjo, sivuseinä, sokkeli), vältetään pahvimaisuutta.
4. **Mittasuhteet hahmoihin:** rakennukset, ovet, kerrokset, hissit ja esineet mitoitetaan hahmojen kokoon (hahmo n. 52 px korkea): ovet ja hissin kori vähintään ~58 px, katutason kerros ~68 px, muut kerrokset ~56 px. Ei matalia "nukkekodin" kerroksia. Ovet, ikkunat ja myymälät mahtuvat aina kokonaan rakennuksen sisään: ne eivät saa tulla osittain kyljen, pilarin tai kuilun yli (rivit sovitetaan `fitRow`-tyyppisesti vapaisiin väleihin). Rakenteiden on oltava luontevia: portaat, rampit, katokset ja kyltit kantavat tukevilla pilareilla, palkeilla tai kiinnikkeillä, eivät ohuiden tikkujen varassa tai ilmassa. Perspektiivi myös taustoissa: kaukana olevat rakennukset ja niiden ovet/ikkunat ovat pienempiä samassa suhteessa (ovi ja ikkunat suhteessa omaan rakennukseensa järkevät), pelaajien tasossa olevat rakennukset ja esineet (ovitalot, kioski, latausasema) hahmojen mittakaavassa. Hahmon suunta vastaa toimintaa: tikapuita kiivetään kasvot tikkaita kohti, joten pelaaja näkee selän (takaa nähty sprite `esaBack`).
5. **Retrografiikka on aina päällä** (pikselipuskuri 320×200, väriportaat, hehku, teksti terävänä).
6. **Taistelun periaatteet:** osuma vain kun raaja koskee vartaloon (`TIP`, `BODY`, `reachOf`), iskujen enimmäistiheys (`ATK_MIN`), ajoitukseen perustuva ketjutus, terävä ohjaus (syötepuskuri `IBUF`, suunta tallennetaan painalluksen hetkellä, humalaviive enintään 0,15 s).
7. **Ei vihjeitä pelaajalle:** tekstilaatikkoon ei kirjoiteta neuvoja iskujen väistämisestä tai taitojen toiminnasta (ei "hyppää", "peräänny", "väistä", ei taitojen selityksiä). Oivaltaminen on osa iloa. Vaara näytetään pelin sisällä (asento, ääni, merkit); ilmoitukset ovat pelkkiä tapahtumia (esim. "TURBORYNTÄYS!").

Kokonaisohje (myös ykkösosalle): `../GRAFIIKKAOHJE.md` – noudatetaan aina, tarkistuslista ennen valmista.

## Rakenne

- `src/*.js` moduulit, liitetään nimijärjestyksessä (`00_tila.js` ensin, `14_peli.js` viimeisenä):
  `00_tila` yhteinen tila · `01_kangas` piirto · `02_aani` ääni · `03_musiikki` · `04_tekstit` · `05_hahmot` spritet ja asennot · `05b_lainat` apufunktiot · `06_kunto` humala · `07_kaksinkamppailu` 1v1 ja yhteinen taistelumekaniikka · `08_elamat` · `09_tauko` · `10_mattinta` sivuttain vierivä mätkintä (myös tuoppikoukku `TUOPPI`) · `10a_alustat` hihnatasot (`L.plats`: yksisuuntaiset tasot, kuljetus, putoaminen, pudotusvahinko `FALL`, seinät `L.walls`, laukut) · `10b_rovaniemi` kenttä 1 Rovaniemen keskusta · `10c_heitot` heitot (horjahdus, kiinniotto, suunta, heitto; myös viholliset) · `10d_rane` välipomo Rysty-Rane (koukku, panssari) · `10e_vihut` tavallisten vihollisten tekoäly (vuorot, saarto, torjunta, rangaistus, sarjat; säädöt `EAI`, `ENG`, `BLOCK`) · `10f_santapark` kenttä 2 Santapark (tontut, liukuhihnat, jää, Hempukan vierailu) · `10g_pukki` pomo Pajakylän paha joulupukki (kaksinkamppailu `FIGHT_PUKKI`, lahjapakettisade, vaiheet) · `10h_lentokentta` kenttä 3 lentokenttä (terminaali, matkatavarahalli, lajittelutorni, portti M1, vartijat, kahvilan vanhus, loppunäytös) · `11_ohjaus` näppäimet, ohjain, kosketus, asetukset · `12_intro` nimiruutu ja päävalikko (`menuItems`) · `12b_alkunaytos` välinäytökset (NES-tyyliset kuvat + kirjoituskoneteksti, `startCut`) · `12c_piha` pelattava mökin piha · `13_grafiikka` retro ja pääsilmukka · `14_peli` pelin kulku, tarkistuspisteet (`CHK`, JATKA-tallennus)
- `src/pohja.html`, `src/tyyli.css` sivupohja
- `python3 koonti.py` → `dist/index.html` (julkinen: pelaaminen lukittu, alkunäytöksen jälkeen "pelattavissa pian") ja `dist/kehitys.html` (kehitysversio: piha ja uudet kentät) ja `dist/testi.html` (julkinen testiversio). Vakiot `JULKINEN` ja `KEHITYS` (kenttävalinta päävalikossa) lisätään koonnissa.

## Työtapa

- Julkinen jakolinkki https://claude.ai/artifact/PfPEXVXgVBtXA21taSFgks julkaistaan tiedostosta `dist/index.html` (pelaaminen lukittu, kunnes käyttäjä toisin päättää).
- Kehitysversio julkaistaan omaan yksityiseen artifactiin tiedostosta `dist/kehitys.html` (linkki SUUNNITELMA.md:ssä).
- Julkinen testiversio julkaistaan tiedostosta `dist/testi.html` (pelattava lentokentän loppuun asti, loppuu "jatkoa seuraa" -ruutuun dramaattisella teemalla); linkki SUUNNITELMA.md:ssä. Ero kehitysversioon: ei KENTÄT-valintaa päävalikossa.
- Kaksinkamppailu on asetuksilla ohjattu (`startFight(cfg)`: vastustajat, tausta, musiikki, kannustajat, `step`/`draw`/`onWin`); uudet pomot omaksi asetuksekseen, ei kopioita moottorista.
- Koonti ja Playwright-testit jokaisen muutoksen jälkeen (koko pelikulku: alkunäytös → nimiruutu → mökin piha (pelattava) → näytös (selostus, road trip) → pelattavissa pian; kenttä ja pomo suoraan käynnistämällä).
- Commit haaraan `claude/paljun-herra-project-import-0ezkqx` ja push myös `main`-haaraan.
- Merkintä `SUUNNITELMA.md`:hen.
