# Rautaparvi – taisterobottipeli (prototyyppi)

Ensimmäisen persoonan taisterobottipeli selaimessa. Grafiikka on tyyliteltyä, varjostettua polygonigrafiikkaa: litteät pinnat, kolmiportainen toon-valaistus ja tummat ääriviivat. Pelaaja ohjaa omaa robottiaan ohjaamosta, ja apuna on kolme tekoälyn ohjaamaa siipimiestä.

- Tiedosto: `mech/index.html` (yksi tiedosto) + `mech/three.min.js` (Three.js r128, MIT, ks. `three.LICENSE`). Jos paikallinen kirjasto puuttuu, sivu lataa sen cdnjs:stä.
- Testaus: Shift+F näyttää kehysnopeuden ja ruudun laskenta-ajan.

## Nykyinen sisältö (v0.1)

- **Ohjaus:** jalkojen suunta ja torson kääntö erikseen (W/S-kaasu jää päälle, A/D kääntää jalkoja, hiiri kääntää torsoa). Askeleet keinuttavat kameraa ja kuuluvat.
- **Aseet:** kaksi keskilaseria (osuvat heti) ja kaksi ohjuspesää (hakeutuvat kohteeseen, kun se on lukittu). Lämpö nousee jokaisesta laukauksesta. Ylikuumeneminen sammuttaa robotin hetkeksi.
- **Vauriomalli:** robotilla on osat torso, vasen käsi, oikea käsi ja jalat. Käden menetys vie siinä olevat aseet. Torson tai jalkojen tuhoutuminen kaataa robotin. Pahasti vaurioitunut jalka hidastaa.
- **Siipimiehet (Kuikka, Ahma, Routa):** käskyt 1 hyökkää kohteeseeni, 2 muodostelmaan, 3 pitäkää asema, 4 vapaa tuli. Siipimiehet kiertävät kohdetta, tarkistavat näköyhteyden ja juttelevat radiossa (osumat, tapot, vauriot ja omat osumat).
- **Viholliset:** Hukka (nopea, lintujalkainen tiedustelija), Karhu (keskiraskas) ja Jätti (raskas). Kolme aaltoa, joiden välissä tehdään kenttäkorjaus (+30 %).
- **HUD:** ohjaamon kehys välimuistissa, tutka, kompassi, kaasu, lämpö, aseiden latausajat, oma vauriokaavio, siipimiesten tila, kohteen tiedot, osumamerkki ja osumasuunnan ilmaisin.
- **Maailma:** tunturilaakso iltaruskossa: korkeuskenttämaasto, männyt, kivet, rauniot, sumu ja varjot. Maaston esineet on yhdistetty muutamaksi verkoksi.

## Suorituskyky

- Maasto, puut ja esteet piirretään muutamalla piirtokutsulla (yhdistetyt verkot, vertex colors).
- Hiukkaset ovat yhtä Points-oliota (kuusikulmaiset hiutaleet), ja laserit, välähdykset ja ohjukset tulevat valmiista pooleista.
- Maastoon osuminen lasketaan korkeuskentästä askeltamalla, ei kolmioihin kohdistuvalla säteellä.
- Ohjaamon kehys piirretään vain koon muuttuessa.
- Materiaalit luodaan kerran väriä kohden (`toon()`-välimuisti).

## Seuraavat ideat

- Robottihalli ennen taistelua: aseiden ja panssarin valinta, eri runkotyypit
- Tehtävät ja tavoitteet (saattue, tukikohdan puolustus, tiedustelu)
- Siipimiesten kokemus ja persoonallisuudet, jotka kantautuvat tehtävästä toiseen
- Lisää aseita: tykki (ammusvarasto), PPC, pitkän kantaman ohjukset
- Maastoon kaupunkialue, joki ja sää (lumisade, yö ja valonheittimet)
- Kosketusohjaus tai peliohjain
- Windows-paketointi samalla tavalla kuin Paljun herrassa
