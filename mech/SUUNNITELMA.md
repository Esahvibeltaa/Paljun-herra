# Työttömät Rellestää (työnimi, ent. Rautaparvi) – pelisuunnitelma ja runko

Ensimmäisen persoonan taisterobottipeli selaimeen ja VR:ään (Meta Quest 3). Grafiikka on tyyliteltyä, varjostettua polygonigrafiikkaa. Pelaaja ohjaa omaa robottiaan ohjaamosta, ja hänellä on kolme tekoälyn ohjaamaa siipimiestä.

**Pelin ydinajatus:** voittaja ei ole se, joka ampuu kovimmin, vaan se, joka näkee ensin eikä tule itse nähdyksi. Panssarointi ja aseiden läpäisy palkitsevat tähtäämisen ja kulmien käytön. Elektroninen sota ja piiloleikki palkitsevat kärsivällisyyden. Siipimiehet tekevät pelaajasta joukkueen johtajan.

**Realismin taso:** "sopivasti". Fysiikkaa ei simuloida, mutta jokaisella järjestelmällä on syy ja seuraus, jotka pelaaja ymmärtää. Nyrkkisääntö: jos pelaaja ei osaa selittää, miksi osuma ei läpäissyt tai miksi vihollinen löysi hänet, järjestelmä on liian monimutkainen tai sitä ei näytetä tarpeeksi selvästi.

---

## 1. Pelin rakenne

| Osa | Sisältö |
|---|---|
| **Kampanja** | Tehtäväsarja Kaamosharjun alueella. Robotit, siipimiehet ja varaosat kulkevat tehtävästä toiseen. Korjauksilla on hinta ja aika. |
| **Robottihalli** | Rungon valinta, aseet, panssarin tyyppi ja jakauma, sensorit ja EW-laitteet. Paino-, tila- ja lämpörajat. |
| **Tehtävä** | Valmistelu (kartta, tiedustelutieto, siipimiesten roolit) → taistelu → arviointi. |
| **Pikataistelu** | Vapaa kartta ja vihollisasetelma testaamiseen ja harjoitteluun. |

**Tehtävätyypit,** joissa EW on keskeinen:
- **Tiedustelu:** tunnista kohteet jäämättä kiinni (havaitsemismittari täyttyy, kun sinut on huomattu)
- **Väijytys:** odota sammutettuna ja iske saattueeseen
- **Tutka-aseman tuhoaminen:** häirintätornit sokaisevat koko lohkon, kunnes ne tuhotaan
- **Puolustus:** pidä laakso, tykistö ampuu vain tähystäjän merkitsemiin kohteisiin
- **Saattue tai pelastus:** suojaa haavoittuvaa yksikköä, ja vihollisen EW-robotti katkaisee viestiyhteydet

**Robottien roolit:** tiedustelija, EW-robotti, rynnäkkörobotti, tarkka-ampuja ja tulituki. Siipimiehille annetaan rooli ennen tehtävää (esim. Routa ajaa häirintärobottia).

---

## 2. Panssarointi, läpäisy ja vauriot

### 2.1 Osumapaikat
Robotilla on osat: **pää, keskitorso, vasen ja oikea torso, kädet ja jalat**. Torsoissa on erikseen **etu-, taka- ja yläpanssari**. Takapanssari on noin kolmasosa etupanssarista ja yläpanssari vielä ohuempi, joten selustaan ja ylhäältä iskevät ohjukset palkitaan.

Jokaisella osalla on:
- **panssarin paksuus** (mm, verrattavissa valssattuun teräkseen) ja **panssarityyppi**
- **panssarin kunto**: osumat kuluttavat, joten sama kohta pettää lopulta
- **sisärakenne**: kun se tuhoutuu, osa irtoaa tai robotti kaatuu
- **komponentit**, joihin läpäisevä osuma voi kohdistua

### 2.2 Osuman laskenta
1. Osumapaikka saadaan todellisesta osumalaatikosta ja pinnan normaalista (ei satunnaisarvontaa).
2. **Tehollinen paksuus** = paksuus ÷ cos(kulma) × panssarityypin kerroin kyseiselle vauriotyypille × kunto.
3. Vauriotyypin mukaan:
   - **Kineettinen:** jos kulma > kimmokekulma (noin 70°) ja läpäisy on niukka → **kimmoke**. Jos läpäisy > tehollinen paksuus → **läpäisy**: jäljelle jäävä energia vahingoittaa sisärakennetta, ja osuma voi osua lentoradalla oleviin komponentteihin. Muuten panssari kuluu.
   - **Kumulatiivinen (HEAT):** läpäisy ei riipu etäisyydestä. Reaktiivinen panssari kumoaa osuman kerran solua kohden.
   - **Energia (laser):** vaurio kertyy säteen ajalta samaan kohtaan, joten tähtäimen pitäminen paikallaan palkitaan. Ablatiivinen panssari ja savu heikentävät.
   - **Räjähde (HE):** heikko läpäisy, mutta sirpaleet rikkovat ulkoisia osia (antennit, sensorit, jalkojen toimilaitteet). Vaikuttaa alueelle.
   - **Ioni / EMP:** vähän rakennevauriota, mutta sensorit ja EW-laitteet häiriintyvät muutamaksi sekunniksi.
4. Palaute pelaajalle: osumamerkki kertoo tuloksen (**läpäisy / kimmoke / ei läpäissyt / kriittinen**), ja kohteen vauriokaavio päivittyy.

### 2.3 Panssarityypit
| Tyyppi | Hyvä vastaan | Heikko vastaan | Muuta |
|---|---|---|---|
| Komposiitti | tasainen | – | perustyyppi |
| Reaktiivinen | HEAT | kineettinen, HE (solut palavat) | kertakäyttöiset solut, raskas |
| Ablatiivinen | energia | kineettinen | kuluu nopeasti |
| Häiveverhoilu | – (pienentää tutkapoikkipinta-alaa) | kaikki | kallis korjata, kuluu osumista |

### 2.4 Komponentit ja niiden vauriot
| Sijainti | Komponentit | Vaurion vaikutus |
|---|---|---|
| Pää | ohjaamo, tutka, IR-sensori, viestilaitteet | sensorikantama pienenee, näyttö häiriintyy, siipimiesyhteys katkeilee |
| Keskitorso | reaktori, gyroskooppi, ECM | lämmöntuotto kasvaa, tähtäin heiluu, kaatumisvaara, häirintä sammuu |
| Sivutorsot | ammusvarasto, jäähdyttimet, aseet | ammusräjähdys (ellei suojakoteloa ole), jäähdytys heikkenee |
| Kädet | aseet, toimilaitteet | ase tuhoutuu, tähtäyksen nopeus laskee |
| Jalat | lonkka-, polvi- ja nilkkatoimilaitteet | ontuminen, hitaus, kaatuminen jyrkässä rinteessä |

### 2.5 Aseet (alustava taulukko, kaikki arvot säädettävissä `WPN`-taulukossa)
| Ase | Tyyppi | Läpäisy | Ohjaus / laukaisu | EW-alttius | Erityistä |
|---|---|---|---|---|---|
| Keskilaser | energia | polttaa | suora | savu | 0,6 s säde, paljon lämpöä |
| Autotykki 30 mm | kineettinen | 60 → 40 mm (0 → 600 m) | suora, ammusten lentoaika | ei | ammukset, kimmokkeita |
| Raidetykki | kineettinen | 150 mm | suora | ei | latautuu, iso sähkömagneettinen piikki paljastaa ampujan |
| Tutkaohjus | HEAT | 120 mm | vaatii tutkalukituksen | silpu, häirintä | lukitus näkyy kohteen tutkavaroittimessa |
| IR-ohjus | HEAT | 100 mm | laukaise ja unohda | soihdut | ei löydä sammutettua robottia |
| Yläiskuohjus | HEAT | 140 mm (yläpanssari) | laserosoitin (oma tai siipimiehen) | savu, osoittimen katkaisu | kohde saa laservaroituksen |
| Raketit | HE | 20 mm | ohjaamaton | ei | alueeseen vaikuttava, EW ei auta |
| Ionitykki | ioni | 30 mm | suora | – | sokaisee sensorit 3 s |
| Tykistö | HE | – | tähystäjän merkintä | merkinnän katkaisu | viive 6–10 s |

### 2.6 Lämpö
Lämpö on resurssi ja myös **paljastava signaali** (ks. luku 3). Aseet, reaktorin teho ja juoksu nostavat lämpöä. Vesi, varjo ja tehon pudotus jäähdyttävät. Ylikuumeneminen johtaa hätäsammutukseen tai, jos ohitus on päällä, sisäisiin vaurioihin.

---

## 3. Elektroninen sota ja piiloleikki

### 3.1 Signaalit (miten robotti näkyy)
Jokaisella robotilla on viisi signaalia, jotka lasketaan jatkuvasti:

| Signaali | Mikä nostaa | Mikä laskee |
|---|---|---|
| **Tutka** (poikkipinta-ala) | koko, kulma (sivu > etu), avoin maasto | kyykky, harjanteen takana oleminen, häiveverhoilu, metalliraunioiden välke |
| **Lämpö (IR)** | reaktorin teho, ampuminen, juoksu, kuumuus | sammutus, vesi, lumisade, kuumat lähteet ja palavat romut taustalla |
| **Näkyvä** | etäisyys, valo, liike, laukausten välähdykset | metsä, savu, yö, sumu, maastoväritys |
| **Ääni ja tärinä** | nopeus, raskas runko, laukaukset | hiipiminen (alle 30 % kaasu), pysähtyminen |
| **Sähkömagneettinen** | oma aktiivinen tutka, ECM, radioliikenne, raidetykki | radiohiljaisuus, passiivisensorit |

### 3.2 Sensorit (miten robotti näkee)
- **Aktiivinen tutka:** pitkä kantama ja tarkka sijainti, mutta tutkavaroitin havaitsee sen noin 1,5-kertaiselta etäisyydeltä. Tutkan päälle laittaminen on kuin huutaisi metsässä.
- **Passiivinen ESM / tutkavaroitin:** havaitsee lähettimet ja antaa vain suunnan (suuntaviiva tutkanäytöllä).
- **IR-kamera:** keskikantama, vahva yöllä, heikko lumisateessa.
- **Optiikka ja zoom:** tunnistaa tyypin, vaatii näköyhteyden ja valoa.
- **Seisminen sensori:** havaitsee liikkuvat robotit ilman näköyhteyttä, mutta vain kun oma robotti seisoo paikallaan.
- **Varoittimet:** tutka- (RWR), laser- (LWR) ja ohjusvaroitin (MAWS).

**Havaitsemisen kaava (periaate):** havaitsemisen todennäköisyys kasvaa, kun signaali × sensorin herkkyys ÷ etäisyysvaimennus × ympäristökerroin ylittää kynnyksen. Näköyhteys tarkistetaan (maaston peittävyys) kaikille paitsi seismiselle. Tulos ei ole päällä/pois, vaan **tiedon laatu kasvaa ajan myötä.**

### 3.3 Kohdetiedon tasot
1. **Ei havaittu**
2. **Kontakti:** suunta tai epätarkka alue (epävarmuusellipsi tutkalla)
3. **Seurattu:** sijainti ja nopeus
4. **Tunnistettu:** tyyppi ja varustus
5. **Lukittu:** tulenjohtokelpoinen, ja ohjukset voivat hakeutua

Tieto vanhenee, ellei sitä päivitetä: kohde muuttuu "viimeksi nähty" -haamuksi, jonka epävarmuus kasvaa. **Datalinkki** jakaa kontaktit parven kesken, joten siipimiehen näkemä vihollinen näkyy myös sinulle. Viestihäirintä katkaisee datalinkin.

### 3.4 Elektroniset vastatoimet
| Keino | Vaikutus | Vastakeino / hinta |
|---|---|---|
| **Kohinahäirintä** | vihollistutkan kantama lyhenee häirintäsektorissa | häirintä näkyy suuntaviivana, ja häirintälähteeseen hakeutuvat ohjukset löytävät sen. Läpäisyetäisyydellä tutka voittaa häirinnän. |
| **Harhautushäirintä** | valekohteita ja lukitusten katkeaminen (etäisyysportin siirto) | ECCM ja taajuushyppely, suuri virrankulutus |
| **Viestihäirintä** | katkaisee vihollisen datalinkin ja käskyt | paljastaa häiritsijän sijainnin |
| **Silpu** | harhauttaa tutkaohjukset | rajoitettu määrä |
| **Soihdut** | harhauttavat IR-ohjukset | rajoitettu määrä, näkyvät kauas |
| **Monispektrisavu** | estää näön, IR:n ja laserit | estää myös oman tulen |
| **Harhamajakka** | maahan pudotettava laite, joka matkii robotin signaaleja 30 s | yksi tai kaksi tehtävää kohden |
| **ECCM** | ohittaa vihollisen häirinnän lähietäisyydellä | vie ECM-paikan |

### 3.5 Tehotilat (piiloleikin ydin)
| Tila | Nopeus | Lämpö | Tutka | Aseet | Huomio |
|---|---|---|---|---|---|
| Taistelu | 100 % | normaali | vapaa | kaikki | – |
| Hiljainen kulku | 40 % | matala | pois | rajoitettu | ääni ja lämpö pienet |
| Sammutus | 0 | jäähtyy nopeasti | pois | ei | lähes näkymätön IR:lle ja tutkalle, käynnistys 6 s |

### 3.6 Tekoäly pelaa samoilla säännöillä
Viholliset ja siipimiehet tietävät vain sen, mitä niiden sensorit ja datalinkki kertovat. Tämä on piiloleikin edellytys, eli tekoäly ei huijaa:
- etsii viimeksi nähdystä paikasta ja tutkii ääniä ja tärinää
- reagoi tutkavaroittimeen (hakeutuu suojaan tai sammuttaa tutkan)
- käyttää häirintää ja harhamajakoita roolinsa mukaan
- vaikeustaso säätää reaktioaikaa, tarkkuutta ja rohkeutta, ei tietoa

### 3.7 Näkyvyys pelaajalle (luettavuus on pakollista)
- **Oma signaalimittari:** viisi palkkia (tutka, IR, näkyvä, ääni, sähkömagneettinen) ja yhteenveto "kuinka helposti minut huomataan"
- **Tutkanäyttö:** kontaktisymbolit tiedon tason mukaan, häirintäsuuntaviivat ja haamut
- **Varoitukset:** "TUTKA KATSOO" ja "LUKITUS" erikseen äänellä ja valolla, ohjuksen suunta
- Tehtävän jälkeen kartta, josta näkee missä sinut havaittiin ja millä sensorilla

---

## 4. Siipimiehet ja komentaminen

**Käskyt** (pikavalikko, VR:ssä osoittamalla):
- Hyökkää kohteeseeni / keskittäkää tuli
- Muodostelmaan / suojatkaa minua
- Siirry pisteeseen (osoitettu paikka maastossa)
- Koukatkaa vasemmalta / oikealta
- Pitäkää asema
- Vapaa tuli / älkää ampuko ennen kuin minä
- **Radiohiljaisuus** (tutka pois, hiljainen kulku)
- **Häirintä päälle / pois**, harhamajakka pisteeseen
- Merkitse kohde tykistölle
- Vetäytykää

**Persoonat:** Kuikka (rohkea, ampuu ensin), Ahma (varovainen, hyvä tähystäjä, leipoo), Routa (EW-asiantuntija, kuiva huumori). Kokemus kasvaa kampanjassa, ja tappiot ovat pysyviä, ellei pelaaja ehdi pelastaa pilottia.

---

## 5. VR-tuki: Meta Quest 3

### 5.1 Periaatteet heti alusta
- **WebXR Quest-selaimessa** (immersive-vr). Sama koodi toimii PC:llä selaimessa ja Quest Linkin kautta.
- **Ohjaamo on 3D-malli myös työpöytäversiossa.** Mittaristo piirretään ohjaamon näyttöihin (canvas-tekstuurit), ei 2D-kerrokseksi kuvan päälle. Näin VR ja työpöytä jakavat saman käyttöliittymän. 2D-kerros jää vain valikoille ja tauolle.
- **Simulaatio, syöte ja näkymä erotetaan toisistaan:** kiinteä simulaatioaskel (esim. 60 Hz), syötekerros (näppäimistö ja hiiri, peliohjain, XR-ohjaimet) ja näkymäkerros (työpöytäkamera tai XR-kamera).

### 5.2 Ohjaus VR:ssä (Touch Plus -ohjaimet)
| Ohjain | Toiminto |
|---|---|
| Vasen tikku | kaasu (eteen/taakse) ja jalkojen kääntö |
| Oikea tikku | torson kääntö (portaaton tai porrastettu, valittavissa) |
| Oikea liipaisin / kahva | aseryhmät 1 ja 2 |
| Vasen liipaisin | aseryhmä 3 / laserosoitin |
| A / B | kohteen valinta / tehotila |
| X / Y | käskyvalikko (osoita ohjaimella kohdetta tai paikkaa) / vastatoimet |
| Pään katse | tähtäys vaihtoehtona: torso seuraa katsetta, aseet kääntyvät katsesuuntaan |

Myöhemmin: virtuaalinen ohjaussauva ja kaasuvipu, joihin tartutaan kädellä, sekä käsien seuranta.

### 5.3 Mukavuus
- Ohjaamo on vakaa viitekehys, mikä vähentää pahoinvointia. Siksi ohjaamo on aina näkyvissä.
- **Ei kameran heiluntaa VR:ssä.** Askeleet ja osumat tuntuvat ohjaamon tärinänä, ohjainten värinänä ja äänenä.
- Kääntymisen reunahämärrys (valinnainen) ja istuma-asennon keskitys.
- Tekstien vähimmäiskoko noin 1,5° näkökulma. Näytöt noin 0,5–0,8 m päässä silmistä, ei ohuita viivoja.

### 5.4 Suorituskykybudjetti (Quest 3)
| Kohde | Tavoite |
|---|---|
| Kehysnopeus | 72 Hz vähintään, 90 Hz tavoite (11–13 ms) |
| Piirtokutsut | ≤ 150 |
| Kolmiot näkyvissä | ≤ 400 000 (molemmat silmät) |
| Varjot | yksi lähivarjokartta (1024) tai läiskävarjot robottien alla |
| Ääriviivat | vain roboteille, etäisyyden mukaan pois (LOD) |
| Ohjaamon näytöt | päivitys 10–15 Hz porrastetusti, ei kaikkia joka kehys |
| Hiukkaset | ≤ 1000, yksi piirtokutsu |
| Lisäksi | kiinteä foveaatio, multiview kun käytettävissä, instanssoidut puut ja robottien osat |

Tyylitelty litteä varjostus on Questille erinomainen valinta: ei tekstuureja, vähän muistia, värit kärkipisteissä.

### 5.5 Testaus
- Työpöydällä: WebXR-emulaattori (Metan Immersive Web Emulator) ja Playwright-testit työpöytätilasta.
- Oikealla laitteella: Quest 3 -selain samassa verkossa tai julkaistusta osoitteesta. VR-tila pitää testata laitteella jokaisen virstanpylvään lopuksi, koska emulaattori ei mittaa suorituskykyä.
- Windows-paketti (Neutralino/WebView2) ei tue WebXR:ää, joten VR toimii selaimen kautta.

---

## 6. Tekninen runko

- **Three.js päivitetään** versiosta r128 tuoreeseen versioon (ES-moduulit importmapilla, ei käännösvaihetta). Uudempi WebXR-tuki, foveaatio ja multiview.
- **Moduulit** yhden tiedoston sijaan: `sim/` (robotit, vauriot, sensorit, EW, tekoäly), `render/` (maasto, robotit, efektit, ohjaamo), `input/`, `ui/`, `data/` (aseet, rungot ja panssarit taulukoina). Artifact julkaistaan useana tiedostona.
- **Data taulukoissa:** `WPN`, `CHASSIS`, `ARMOR`, `SENSOR`, `ECM`, `SIG` (signaalikertoimet). Tasapainotus ei vaadi koodimuutoksia.
- **Deterministinen simulaatio** (kiinteä askel, siemenellinen satunnaisuus) helpottaa testausta ja tekee moninpelin mahdolliseksi myöhemmin.
- **Sensorilaskenta harvemmin kuin kehys:** havaitseminen 5–10 Hz, näköyhteys välimuistissa, maaston peittävyys korkeuskentästä.

---

## 7. Virstanpylväät

| # | Sisältö | Valmis kun |
|---|---|---|
| M0 | Runko: moduulit, uusi Three.js, kiinteä askel, syötekerros, **3D-ohjaamo ja WebXR-tila** | prototyyppi pyörii Questillä 72 Hz:llä ohjaamossa |
| M1 | Vauriomalli: osumapaikat, kulmat, läpäisy, panssarityypit, komponentit | kimmokkeet ja läpäisyt näkyvät ja tuntuvat |
| M2 | Signaalit ja sensorit, kohdetiedon tasot, tekoäly sensorien varassa | sammutettu robotti voi oikeasti piiloutua |
| M3 | EW: häirintä, vastatoimet, ohjausten tyypit, varoittimet | tutkaohjus kumoutuu silpulla, ja häiritsijä paljastuu |
| M4 | Siipimieskäskyt, VR-osoitus, persoonat ja radio | parven voi johtaa koukkaukseen ilman näppäimistöä |
| M5 | Robottihalli ja kampanjan ensimmäiset 3 tehtävää | pelattava kokonaisuus |
| M6 | Sisältö, ääni, sää ja yö, viimeistely | – |

---

## 8. Avoimet päätökset

- **Moninpeli:** tuleeko joskus? Jos tulee, deterministinen simulaatio ja palvelinarkkitehtuuri on hyvä ottaa huomioon jo M0:ssa.
- **Sävy:** vakava sotilassimulaattori vai nykyinen kuiva suomalainen huumori? (Suositus: vakava mekaniikka, huumori radiossa.)
- **Istuen vai seisten VR:ssä:** suositus istuen (ohjaamo), seisten valinnaisena.
- **Mixed reality:** Quest 3:n läpinäkyvyystilassa ohjaamo omassa olohuoneessa. Hauska lisä, ei ydinominaisuus.

---

## Pelin perusrunko (luonnos v0.4)

Tarkentaa kohtaa 1. Tavoite: jokaisella tehtävällä on seurauksia, ja piiloleikki kannattaa myös talouden kannalta.

**Päätetty (joulukuu 2026):** dynaaminen rintama; kaikki siirtyy tehtävästä toiseen (vauriot, ammukset, vastatoimet; korjaus maksaa rahaa ja päiviä); pilottien kuolema valittavana tilana (Normaali / Rautamieli); toteutus aloitetaan tehtävärakenteesta (v0.4).

### Pelisilmukka
1. **Kampanjakartta**: alueet, rintamalinja, tiedustelutieto (varmat ja epävarmat merkinnät), tarjolla 2–3 tehtävää.
2. **Valmistelu**: tehtävän tavoite, tunnettu vihollisasetelma (tiedustelun tarkkuus näkyy), sää ja vuorokaudenaika, siipimiesten roolit ja varustus.
3. **Tehtävä** (10–20 min, sopii VR-istuntoon): lähestyminen → havaitseminen → taistelu tai ohitus → poistuminen.
4. **Arviointi**: tavoitteet, saalis (romun ja osien keruu), vauriot, pilottien kokemus, rintaman muutos.
5. **Halli**: korjaukset (raha + aika), varustemuutokset, täydennykset. Takaisin kampanjakarttaan.

**Pääsuunnittelupäätös**: vauriot, ammukset ja vastatoimet siirtyvät tehtävästä toiseen. Siksi taistelun välttäminen on oikea vaihtoehto, ei pelkkä tyylipiste.

### Kampanja
- **Dynaaminen rintama** kiinteän tarinan sijaan: noin 12 aluetta, ja jokaisella on omistaja ja merkitys (tutka-asema, huoltovarasto, tykistö, silta).
- Alueiden vaikutukset seuraaviin tehtäviin: tuhottu tutka-asema → vihollisella ei datalinkkiä sillä lohkolla; vallattu varasto → halvemmat korjaukset; vihollisen tykistö → aikaraja.
- **Aika kuluu**: jokainen tehtävä vie päiviä, ja korjaus vie päiviä. Vihollinen etenee, jos sitä ei hidasteta. Tämä painostaa ottamaan riskejä ilman kovaa aikarajaa.
- **Kertomus** kevyesti radion ja valmistelun kautta: komentaja, siipimiesten luonteet, vastapuolen ässäpilotti, joka toistuu.
- Kampanjan pituus noin 15–25 tehtävää, voitto valtaamalla vihollisen esikunta-alue.

### Talous (kevyt, kolme resurssia)
| Resurssi | Saadaan | Kuluu |
|---|---|---|
| **Rahat** | tehtäväpalkkio, tiedustelun bonus (havaitsematta) | korjaukset, uudet aseet ja rungot |
| **Osat** | saalis tuhotuista roboteista (tarkka tuho = paremmat osat) | aseiden ja komponenttien vaihto |
| **Aika** (päivät) | – | korjaukset, matkat; vihollinen etenee |

- Panssarin kulumisella ja rakennevauriolla on eri hinta: panssarilevy on halpa, rakenne ja komponentit kalliita.
- Saalis riippuu tuhotavasta: reaktorin tai ohjaamon tuho jättää aseet ehjiksi, ammusvaraston räjähdys ei jätä mitään. Tämä palkitsee tarkkuuden ja vauriomallin ymmärtämisen.

### Halli ja robotin rakentaminen
- **Rungot**: kevyt (25–35 t), keski (40–55 t) ja raskas (60–80 t). Rungolla on kiinteä nopeus, rakenne, signaalit ja osakohtaiset paikkamäärät.
- **Rajat**: paino (t), tila (paikat osittain), lämpö (jäähdyttimet), teho (reaktori: ECM ja tutka vievät tehoa).
- **Panssari** osittain: paksuus (mm) ja tyyppi. Etu-, taka- ja kattojakauma on säädettävä. Kevyt takapanssari on aina riski.
- **Sensoripaketti**: tutka (kantama ↔ havaittavuus), passiivinen IR, ESM ja seisminen anturi. Häiveominaisuudet (RCS-pinnoite, lämpösuojat) maksavat painossa ja jäähdytyksessä.
- **Kuormat tehtäväkohtaisesti**: silppu, soihdut ja harhamaalit vievät paikkoja, eli asepaikka ja vastatoimi kilpailevat keskenään.

### Pilotit ja siipimiehet
- Neljä pilottia (pelaaja + 3), myöhemmin reservi. Taidot: **ampuminen**, **ohjaus**, **EW/sensorit**, **kurinalaisuus** (noudattaako hiljaisuuskäskyä vai ampuuko liian aikaisin).
- Kokemus nostaa taitoja hitaasti. Luonteenpiirteet ovat kiinteitä (esim. Ahma kiirehtii, Routa varovainen).
- **Haavoittuminen**: robotin tuho → pilotti heittoistuimella, sairaalassa X päivää; ohjaamon läpäisy voi tappaa. Valinta pelin alussa: "Rautamieli" (pysyvä kuolema) tai normaali.

### Tehtävän rakenne
- **Tavoitteet**: pää + sivutavoitteet (esim. "tuhoa tutka" + "pysy havaitsemattomana 3 min ajan").
- **Saapuminen ja poistuminen**: poistumisalue kartalla. Voittoa ei tarvitse odottaa viimeiseen viholliseen; vetäytyminen on aina mahdollista ja säästää robotit.
- **Vihollisen tilat**: partio → epäily (tarkistaa ESM-suuntiman tai äänen) → hälytys (datalinkki jakaa tiedon) → takaa-ajo. Pelaaja näkee hälytystason HUDissa.
- **Vihollisen koostumus** rintaman ja tiedustelun mukaan. Tiedustelematon alue = epävarma valmistelutieto.

### Vaikeustasot ja avustukset
- Avustukset erikseen säädettävinä: kohdetietojen näyttö, tähtäysavustus, vauriomallin selitykset, VR-mukavuus.
- Vaikeustaso muuttaa vihollisen tekoälyn tarkkuutta ja havaitsemisherkkyyttä, ei panssaria ("ei luotisieniä").

### v0.4 toteutettu
- **Tehtävät** taulukossa `MISSIONS`: *Tiedustelu: Hiljainen silmä* (kaksi partiota reitillä + vartioasema, tunnista 4, palaa; sivutavoite: ei hälytystä) ja *Puolustus: Laakson pito* (vanhat aallot; sivutavoite: kaikki siipimiehet hengissä).
- **Hälytystilat** (`ALERT`): PARTIO → EPÄILY → HÄLYTYS. Epäilymittari täyttyy vihollisen parhaan havaintotason mukaan (kontakti 0,05/s, seurattu 0,3/s, tunnistettu 0,5/s) ja tyhjenee 0,03/s. Osuma viholliseen hälyttää heti. Partio kävelee puolella nopeudella eikä lähde tutkimaan kontakteja ennen epäilyä. Hälytyksessä tutkat päälle ja esikunta ohjaa etsintään.
- **Optinen tunnistus** (`OPT`): vihollinen tähtäimessä `1,2 s · d/200 m / sumu` → taso 3 ilman lähetystä. Tarpeen, koska aiemmin tunnistus vaati niin lyhyen matkan, että vihollinen näki ensin. Mitattu: 200 m noin 1,2 s, 350 m noin 2,1 s.
- **Poistumisalue**: alueelle palaaminen (3 s) päättää tehtävän; jos päätavoitteet ovat kesken, tulos on *Vetäydyttiin*. HUDissa merkki ja etäisyys, tutkassa katkoviivaympyrä.
- **Arviointiruutu**: tavoitteet ✓/✗, vihollisen tila lopussa, tuhot, osumatarkkuus, siipimiehet, oma rakenne, aika. Uudelleen tai valikkoon.
- HUDissa vihollisen tila, epäilymittari ja tavoitelista vasemmassa yläkulmassa.

### Katsesektori ja kertyvä havainto (v0.4.1)
Kaikki robotit (myös pelaajan Vartija) skannaavat ympäristöä passiivisilla sensoreilla (näkö, IR) pala kerrallaan. Tutka toimii ennallaan, koska sillä on oma pyyhkäisynsä. Arvot taulukossa `GAZE`.
- **Sektori 45°** (`half` 22,5°), viipymä 0,5 s. Järjestys rintamasuunnasta: 0, −45, 0, +45, 0, −90, 0, +90, 0, −135, 0, +135, 0, 180, eli joka toinen katse eteen. Koko kierros kestää 7 s.
- **Reunanäkö** sektorin ulkopuolella: herkkyys 0,2, liikkuvalla kohteella enintään 0,5. Alle 60 metrin päässä kaikki huomataan.
- **Seuranta**: enintään 3 jo havaittua kohdetta pysyy kameroilla sektorista riippumatta.
- **Vihjeet ohjaavat katsetta**: epämääräinen havainto, osuma (ampujan suunta) ja datalinkin kohde, jota robotti ei itse näe, saavat joka toisen katseen 3–4 s ajan.
- **Havainto kertyy**: `see += aika · selkeys / 0,8 s` (selkeys enintään 3), hiipuu 0,1/s. Taso 2 vaatii kertymän ja näköyhteyden juuri nyt. Heikko kohde (selkeys < 1) ei koskaan muutu seuratuksi, vaan näkyy korkeintaan epävarmana kontaktina.
- **Tunnistus kertyy**: `idp += aika · min(2, näkö/1,6) / 2,5 s`, kun näkö ≥ 60 % tunnistusrajasta. Kaukana oleva tai sumuinen kohde tunnistetaan hitaasti, selkeä nopeasti. Tutkan tunnistus (rr ≥ 2,6) pysyy välittömänä.
- **HUD**: tutkanäytöllä keltainen kiila näyttää omien kameroiden katseen; F2 näyttää jokaisen robotin katsesuunnan.

Mitattu (Karhu paikallaan, Vartija taistelutilassa, paikallaan):

| Suunta ja matka | Havaittu | Tunnistettu |
|---|---|---|
| Edessä 150 m | 1,1 s | 3,0 s |
| Kyljessä 150 m | 5,0 s | 6,9 s |
| Takana 150 m | 3,4 s | 6,5 s |
| Edessä 300 m | ei (näkösignaali alle rajan) | – |

Seuraus: vihollisen kylkeen tai taakse hiipiminen antaa useita sekunteja lisäaikaa, ja liike paljastaa reunanäölle.

### Radiopuhe ja osumatehosteet (v0.4.2)
- **Radiopuhe englanniksi** selaimen puhesynteesillä (Web Speech API, toimii myös Questin selaimessa). Jokaisella lähettäjällä on oma sävelkorkeus, puhetahti ja toivottu murre (`VOICE`): Kuikka kirkas ja nuori (en-US), Ahma nopea ja innokas (en-AU), Routa matala ja rauhallinen (en-GB), komento arvokas (en-GB). Jos murretta ei löydy, valitaan eri ääni kuin muilla.
- Oma jono: korkeintaan 2 odottavaa viestiä, vanhin pilotin viesti putoaa ja komennon viesti säilyy. Puheen ajan soi radiokohina, ja lopuksi kuuluu kuittausnaksaus. Vahtikoira estää jumiutumisen, jos selain ei kerro puheen loppuneen. N kytkee puheen päälle tai pois, ja tauko pysäyttää puheen.
- Ajotietokoneen ilmoitukset pysyvät suomeksi tekstinä (käyttöliittymä), ja radio on englanniksi.
- **Osumatehosteet** (`hitFx`): kimmoke = kapea valkoinen kipinäsuihku heijastussuuntaan ja kilahdus; ei läpäisyä = laaja kipinäsuihku, panssarisirpaleet ja kolahdus; läpäisy = sula metalli ja savu ulospäin pinnasta ja rusahdus; kriittinen = lisäksi siniset sähkökipinät. Laser kuumentaa osumapisteen hehkuvaksi, valuttaa sulaa ja nostaa kuumuuden savua.
- Vaurioitunut robotti (osa tuhottu tai keskitorso alle 35 %) kipinöi ajoittain sähköisesti (`damageSparks`).
- Uudet äänet: ping, clang, crunch, zap, sizzle, squelch. Hiukkaspooli kasvatettiin 2 600:aan.

### Kävelyn massa ja inertia (v0.4.3)
- Rungoilla on massa (`TYPES.mass`): Hukka 30 t, Kuiskaaja 40 t, Vartija 50 t, Karhu 55 t, Jätti 85 t. Kiihtyvyydet jaetaan massakertoimella (massa/50).
- **Kiihdytys** 5 m/s² ja **jarrutus** 7 m/s² Vartijalla: täyteen vauhtiin noin 3 s, Jätillä yli 5 s. **Kääntyminen** on myös inertiaalinen: ohjain antaa halutun kääntönopeuden ja massa hidastaa muutosta (Vartija noin 0,5 s täyteen kääntönopeuteen). Tekoäly hidastaa käännöstä ennen tavoitesuuntaa, ettei heilahda yli.
- **Rinteet**: ylämäki hidastaa (korkeusero 4 m matkalla × `slope`), alamäki kiihdyttää hieman (enintään +12 %).
- **Ohjaamon jousi** (`WALK`, `CAM`): askeleen isku painaa ohjaamoa alas ja nyökäyttää, ja jousi-vaimennin palauttaa sen. Painonsiirto jalalta toiselle heiluttaa ohjaamoa sivuttain, kiihdytys painaa nokkaa ylös ja jarrutus alas, ja kaarteessa ohjaamo kallistuu. Raskaampi runko iskee kovemmin. Askelääneen tuli ohjaamon kolahdus.

### Vihollisen radioliikenne ja salakuuntelu (v0.4.4)
- Vihollisryhmillä on kutsumerkit (`CALLS`: Hammer, Anvil, Tongs + numero). Ne puhuvat englantia omilla äänillään (`VOICE.E0–E2`: eri sävel, tahti ja murre, enemmän kohinaa).
- **Milloin puhutaan** (`ELINES`): ryhmänjohtajan tilannetiedotus partiossa 25–45 s välein, epäily (suunta mainitaan), hälytys, kohteen havainto (suunta ja matka), osuma, tappio ("We lost Anvil 2!") ja hälytyksen jälkeinen etsintä.
- **Sieppaus**: pelaajan passiivinen ESM kuulee lähetykset 1 100 m:iin asti, kun robotti on päällä (taistelu- tai hiljainen tila; ei sammutettuna). Alle 550 m puhe kuuluu selvänä, sen jälkeen sanoja katoaa matkan mukaan ("all quiet. … quiet, if … ask …").
- **Tiedusteluarvo**: siepattu lähetys antaa suuntiman lähettäjään (tutkassa katkoviiva, pysyy 6 s), ja puheesta kuulee, mitä vihollinen tietää ("visual on hostile mech, bearing south-west"). Lähetys on myös EM-signaali, jonka siipimiesten ESM havaitsee.
- Rajoitukset: vähintään 4 s kaikkien lähetysten välissä ja 10 s saman lähettäjän; hälytys- ja tappioilmoitukset ohittavat tauot.
- Testattu: 400 m selvä ja suuntima, 900 m katkonainen ja suuntima, 1 500 m ei mitään, sammutettuna ei mitään.

### Epätarkkuus, tutka- ja lämpövaroitin (v0.4.5)
- **Seurannan virhe** (`TRK`): seurattu kohde (taso 2+) ei ole enää tarkka. Tutkaseurannassa suuntimavirhe on aluksi noin 3° ja etäisyysvirhe 6 %; näköseurannassa suunta on tarkempi (1°) mutta etäisyys huonompi (18 %). Virhe kulkee hitaasti satunnaisesti ja puoliintuu noin 3 sekunnin seurannalla. Tutkanäytössä kohteen ympärillä on epävarmuusympyrä, ja ilman selvää näköyhteyttä HUD-merkki piirretään arvioituun paikkaan.
- **Varoitin on oma mittarinsa** tutkan oikealla puolella, ja ylös on torson suunta. Vanhat tarkat suuntanuolet tähtäimen ympäriltä ja tutkan reunalta poistettiin.
  - **Tutkat**: symboli T suuntimalla. Mitä voimakkaampi signaali, sitä lähempänä keskustaa (log-asteikko), eli etäisyyttä ei voi lukea suoraan, koska tutkan teho ja suunta vaikuttavat. Kaari symbolin kohdalla näyttää suuntiman epävarmuuden. Lukitus punaisena vilkkuvana ympyränä.
  - **Lämpö**: oman passiivisen IR-sensorin havaitsemat lämpölähteet sektoripalkkina reunalta keskustaa kohti; pituus kertoo voimakkuuden ja leveys suuntiman epävarmuuden.
  - **Ohjukset**: M vilkkuu 45° tarkkuudella suunnassa, matka karkeasti säteessä.
- **Kolmiomittaus** (`RWR`): suuntiman virhe on alussa 26° (tutka) tai 34° (lämpö). Se pienenee ajan myötä hitaasti ja nopeasti, kun oma robotti liikkuu sivuttain suuntimaan nähden. Mitattu: tutka 25° → 20° paikallaan → 12° sivuttain liikkuen; lämpö 33° → 26° → 16°. Seuranta katoaa 4 s kuluttua.

### Tutkan pyyhkäisy ja sektorit (v0.4.6)
- Keila (puolileveys 5°) kiertää 180°/s (`RSCAN`). Kohde saa tutkahavainnon vain, kun keila osuu siihen. Pyyhkäisyjen välissä seuranta jatkuu muistista, ja arvioitu paikka etenee viimeisellä nopeusvektorilla; tutkanäytöllä kohteet hyppäävät pyyhkäisyn tahdissa.
- **Sektorit** (pelaaja: Y vaihtaa, H/J tai hiiren rulla kääntää sektoria 15° askelin): 360° (pyörii, päivitys noin 2 s), 180° ja 45° (pyyhkii edestakaisin; 45° päivittyy käytännössä joka sensorikierroksella, 0,2 s). Tekoäly käyttää 360°:ta etsiessään ja 45°:ta kohteen suuntaan, kun kohde on tiedossa.
- **Lukitus (STT)**: lukituksen jälkeen keila pysyy kohteessa, eikä muita kohteita päivitetä tutkalla.
- **Piiloutuminen**: vihollisen ESM kuulee tutkasi täysillä vain, kun keila pyyhkäisee sen yli; muuten vain sivukeilan (10 %), joka riittää havaintoon vain hyvin läheltä. Kapea sektori ei siis hälytä sektorin ulkopuolisia. Tutkavaroitin (RWR) päivittyy samoin vain keilan osuessa, joten symbolit himmenevät pyyhkäisyjen välissä.
- Mitattu (kohde edessä 300 m): 360° osumaväli noin 1,3 s, 45° noin 0,2 s. Sivulla (90°) oleva vihollinen: 45°-sektorilla ESM-signaali 0,6 (ei havaintoa), 180°:lla 6,0 (havaitsee).

Hiottavaa: epäilyn nopeus (harjanteella seisova vartija näkee 200 metristä hiljaisessa tilassa olevan robotin parissa sekunnissa), siipimiesten hiiviskely (pysyvät muodostelmassa ja paljastavat helposti), partioreittien sijoittelu maaston mukaan.

### Toteutusjärjestys (rautalanka)
| Vaihe | Sisältö | Valmis kun |
|---|---|---|
| v0.4 | Tehtävärakenne: tavoitteet, poistumisalue, vihollisen hälytystilat, arviointiruutu | yhden tehtävän voi voittaa välttämällä taistelun |
| v0.5 | Pysyvä tila: vauriot ja ammukset siirtyvät, korjaukset rahalla ja ajalla, yksinkertainen halli (aseiden vaihto) | kolmen tehtävän ketju |
| v0.6 | Kampanjakartta, alueiden vaikutukset, saalis tuhotavan mukaan | rintama liikkuu |
| v0.7 | Rungot, paino- ja lämpörajat, panssarijakauma, pilottien taidot | oma robotti rakennettavissa |

---

## Rautalankamalli (v0.2): mekaniikan hionta

Prototyyppiä käytetään rautalankamallina: grafiikka pysyy yksinkertaisena, ja mekaniikat rakennetaan ja säädetään siinä. Kaikki säätöarvot ovat taulukoissa tiedoston alussa (`WPN`, `ARMOR_BASE`, `ARMOR_TYPES`, `CRIT`, `SENS`, `MODES`, `CM`, `TYPES`).

**F2 = rautalankanäkymä:** pinnat ääriviivoina, ja jokaisen robotin päällä näkyvät signaalit (tutka, IR, näkyvä, ääni, sähkömagneettinen), kummankin puolen havaintotaso siitä sekä tutkalukitukset.

### Toteutettu
- **Vauriomalli:** 8 osaa, panssari edessä, takana ja ylhäällä, iskukulma, kimmoke (kineettinen > 68°), läpäisy, panssarin kuluminen, kolme panssarityyppiä, vaurion siirtyminen tuhoutuneesta osasta ja komponentit (reaktori, gyro, sensorit, jäähdytin, ECM, toimilaitteet, aseet, ammusvarastot, jotka voivat räjähtää).
- **Aseet:** keskilaser (säde 0,5 s, vaurio kertyy kohtaan, jossa tähtäin pysyy), autotykki (3 laukauksen sarja, lentoaika, läpäisy heikkenee matkalla), tutkaohjus (vaatii lukituksen ja ohjautuu vain niin kauan kuin ampuja pitää lukituksen, tai hakeutuu häirintälähteeseen) ja IR-ohjus (laukaise ja unohda, mutta menettää kylmän kohteen).
- **Signaalit ja sensorit:** tutka, IR, silmä, seisminen ja ESM; näköyhteys maastosta ja esteistä; metsien peittävyys; sumu. Havaintotasot: kontakti, seurattu, tunnistettu ja kadotettu haamu. Datalinkki jakaa tilannekuvan, ja vihollisen häirintä 250 m säteellä katkaisee sen.
- **EW:** kohinahäirintä (vihollistutkan kantama −60 %, läpäisyetäisyys 180 m, suojaa myös 70 m säteellä olevia liittolaisia), silppu, soihdut ja harhamajakka (matkii robottia 30 s, silmä paljastaa sen läheltä).
- **Varoittimet:** tutkavaroitin (TUTKA KATSOO, suunta), lukitusvaroitin ja ohjusvaroitin (suuntanuolet ja äänimerkki).
- **Tehotilat:** taistelu, hiljainen (40 % nopeus, IR ×0,55, ääni ×0,35) ja sammutus (käynnistys 6 s).
- **Tekoäly** käyttää vain omia sensoreitaan ja datalinkkiä: etsii kadotettuja kontakteja, partioi tiedustelutiedon varassa, käyttää silppua ja soihtuja ja kytkee häirinnän päälle, kun siihen lukitaan. Routa häiritsee jatkuvasti.
- **Siipimieskäsky 5: hiljaisuus** (tutkat ja häirintä pois, hiljainen tila, tuli vain jos heitä ammutaan).
- **Oma signaalimittari** ja arvio siitä, tietääkö vihollinen sinusta (PIILOSSA / EPÄILTY / HAVAITTU / KADOTETTU).

### Suunnittelupäätökset hionnan aikana
- **Maavälke:** paikallaan seisovan kohteen tutkasignaali ×0,45 (Doppler erottaa liikkuvat kohteet), ja metsä pienentää sitä edelleen. Ilman tätä sammutus ei piilottanut tutkalta lainkaan.
- **Tutkan kantama on lineaarinen signaaliin nähden** (ei neliöjuuri). Tämä on pelattavuusratkaisu, jolla paikallaan oleminen ja häiveverhoilu tuntuvat.
- **Kriittisiä osumia harvennettiin** (10 % + 30 % × ylijäämäläpäisy, reaktori kestää 3 osumaa). Muuten robotit kaatuivat liian usein reaktoriosumaan ennen rakenteen pettämistä.
- **Uusi suuntakontakti ei saa tarkkaa sijaintia ilmaiseksi** (bugikorjaus).
- **Havaintoarvio lasketaan jokaisen vihollisen omasta tiedosta**, koska häirintä voi katkaista niiden datalinkin.

### Mitatut luvut (keskitorso, 200 m, 20 toistoa)
| Kohde | Ase | Edestä | Edestä 45° | Takaa |
|---|---|---|---|---|
| Hukka (kevyt) | laser | 4 sädettä | 5 | 2 |
| Vartija (keski) | laser | 8 | 8 | 5 |
| Vartija | autotykki | 19 ammusta | 27 | 6,5 |
| Vartija | tutkaohjus | 4 | 6 | 3 |
| Jätti (raskas, reaktiivinen) | autotykki | 31 | 41 | 9 |
| Karhu (reaktiivinen) | tutkaohjus | 5 | 6 | 3 |

Havaitseminen (Karhu, aktiivinen tutka, avoin maasto):
| Pelaaja | 450 m | 300 m | 200 m |
|---|---|---|---|
| liikkuu | havaittu | tunnistettu | tunnistettu |
| sammutettu | ei havaittu | havaittu | havaittu |
| häirintä päällä, tutka pois | vain suunta (ESM) | – | – |

Vastatoimet: silppu harhauttaa noin 70 % tutkaohjuksista ja soihdut noin 75 % IR-ohjuksista. Soihdut eivät vaikuta tutkaohjuksiin.

### Pulssi-Doppler-tutka (v0.3)
Tutka erottaa kohteen maavälkkeestä sen säteisnopeuden perusteella. Kaikki arvot taulukossa `SENS`, laskenta funktiossa `dopplerMotion`.

- **Säteisnopeus ja lovi**: vain tutkaa kohti tai siitä poispäin oleva nopeuden osa näkyy. Alle `notch` (3 m/s) säteisnopeus putoaa loveen ja kohde sulautuu välkkeeseen; pehmeä siirtymä `notchSoft` (4 m/s).
- **Oma liike levittää lovea**: liikkuvan tutkan välke leviää Doppler-taajuuksille, lovi kasvaa `notchOwn` × oma nopeus (20 m/s → lovi 8 m/s). Paikallaan seisova tutka näkee parhaiten.
- **Mikro-Doppler**: jalat ja toimilaitteet heiluvat, joten kävelevä robotti ei koskaan putoa loveen kokonaan (`micro` 0,25 täydellä nopeudella). Sammutettu ja paikallaan oleva robotti putoaa kokonaan.
- **Välke etäisyysportissa**: välke kilpailee kohteen kanssa vain samassa etäisyysportissa (±`gate` 60 m) ja keilan sisällä (puolikulma `beam` 0,02 rad). Harjanteella seisova, alhaalta katsottu kohde saa vähemmän välkettä; selvä siluetti taivasta vasten näkyy HUDissa merkinnällä TAIVAS. Maaston loiva muoto tekee tästä harvinaisen (noin 1–2 % satunnaisista asemista), mutta osittainen etu tulee jatkuvasti.
- **Silppu ja Doppler**: silppupilvi pysähtyy heti, joten se harhauttaa parhaiten, kun kohde on lovessa: `chaffEff = chaffMin + (1-chaffMin)·(1-dop)`. Säteittäin liikkuvaa kohdetta vastaan silppu toimii heikosti. Opetus: käänny poikittain (beaming) ja heitä silppu.
- **Harhamaali**: lähettää tekaistua Doppler-paluuta (`decoyDop` 0,7).
- **Tekoäly**: lukituksen saanut robotti kääntyy hetkeksi poikittain tutkaan nähden (`beamT` 4 s).
- **HUD**: varoitus LOVESSA/TAIVAS, tutkavaroitin (RWR) erottaa etsinnän ja lukituksen, kohteen nopeusvektori ja säteisnopeus tasolla 2+.

Mitattu (Karhun tutka → Vartija, 350 m):

| Tilanne | rr | dop | Taso |
|---|---|---|---|
| Paikallaan | 1,22 | 0 | seurattu |
| Lähestyy suoraan | 2,72 | 1 | tunnistettu |
| Poikittain (lovi) | 1,59 | 0,25 | seurattu |
| 45° kulmassa | 2,71 | 1 | tunnistettu |
| Poikittain, tutka liikkuu 20 m/s | 1,69 | 0,25 | seurattu |
| Hidas lähestyminen, tutka liikkuu | 1,56 | 0,16 | seurattu |

Maastossa on taitetusta kohinasta tehdyt kapeat harjanteet (`RIDGE`): harjanteella seisova ja alhaalta katsottu kohde on taivasta vasten noin 38 %:ssa asemista, satunnaisissa asemissa noin 8 %.

Silppu tutkaohjusta vastaan pelin vaihtelevissa kulmissa: 48 % (aiemmin kiinteä 70 %), soihdut IR-ohjusta vastaan 78 %.

### Seuraavaksi hiottavaa
- Pelituntuma: kestääkö laserin pitäminen kohteessa liian kauan? Onko autotykki edestä liian heikko?
- Tekoälyn piiloleikki: viholliset pysähtyvät kuuntelemaan (seisminen sensori), ja siipimiehet ymmärtävät mennä metsään hiljaisuuskäskyllä.
- Yläiskuohjus ja tähystäjän merkintä, tykistö
- Kartta- ja tehtävätavoitteet (nyt vain aallot)

## Prototyypin v0.1 sisältö
`mech/index.html` + `mech/three.min.js` (Three.js r128, MIT). Ohjaamonäkymä, toon-polygonigrafiikka, siipimiehet, vihollisaallot ja 2D-HUD. Shift+F näyttää kehysnopeuden. Artifact: https://claude.ai/artifact/2aFCoKsQ8aaNQWWFxbXpYS

## Englanninkielinen käyttöliittymä ja siivous (v0.4.7)

- Kaikki pelin tekstit (valikko, HUD, viestit, tehtävät, loppuraportti, aseet, mechit) englanniksi. Suomennos tehdään myöhemmin omana kielitiedostonaan.
- Mechtyypit: Warden, Wolf, Bear, Whisper, Giant (sisäiset avaimet ennallaan). Siipimiesten kutsumerkit Kuikka/Ahma/Routa säilyvät.
- Tutkavaroitin on nyt **EWR** (electronic warning receiver), myös koodissa (`EWR`, `drawEWR`, `LY.ewr`).
- Siivous: scope-analyysi (acorn + eslint-scope) ei löytänyt kuin muutaman kuolleen muuttujan: `heatBeepT`, käyttämätön `m.pRadar`-lippu (korvattu `pRadarT`:llä), turhat silmukkamuuttujat EWR-piirrossa.

## Tähtäin, gimbaali ja zoom (v0.5-luonnos)

- Torso kääntyy tykkitornin tapaan 360° jalkoihin nähden ja ±20° pystysuunnassa (`AIM`).
- Aseiden gimbaali: tähtäin liikkuu ±10° (20×20°) torson suunnasta ennen kuin torso lähtee kääntymään (1,2 rad/s sivulle, 0,7 rad/s pystyyn). Rajan sisällä torso keskittyy hitaasti tähtäyspisteeseen tähtäimen liikkumatta, joten gimbaalin vara palautuu. C kääntää torson jalkojen suuntaan.
- Zoom (V): pois → 4× → 8×. Suurennettu kuva piirretään toisella kameralla saksittuna tähtäimen ympärille, kulmissa |‾ ‾| / |_ _| -merkit, 1°:n jaot, etäisyysmittari (RNG) ja valitun kohteen sulut zoomin mittakaavassa. Maailmamerkit rajataan pois ikkunan alueelta. Hiiri on zoomattuna tarkempi (herkkyys / suurennos).
- Zoom pidentää optisen tunnistuksen kantamaa (`ZOOM.idRange` 1 / 1,5 / 2): 550 m tunnistus onnistuu 8×-zoomilla.
- HUD: nopeus km/h ja kaasu (vasen asteikko), korotus ±30° torson rajoineen (oikea), torson kierto L/R asteina, gimbaalin rajan kulmamerkit, etäisyys tähtäimen alla. Lukemat ääriviivatekstinä (`hudText`).
- Suorituskyky: zoom-kuva käyttää pääkuvan varjokarttaa. Ohjelmistorenderöinnissä kehysaika 2,5 → 5,5 ms, koska maasto on yksi 85 000 kolmion verkko eikä rajaudu pois kapeasta näkymästä. Näytönohjaimella lisäkuorma on pieni. Jatkossa maaston paloittelu auttaisi molempia kameroita.

## HUD-korjaukset, lämpökamera, sää ja savu (v0.5.1)

- Radioviestit vasempaan yläkulmaan tavoitteiden alle, näkyvät 5 s (`MSG`). Uusin ylimpänä, eivätkä ne mene zoom-ikkunan tai nopeusasteikon päälle.
- Kompassissa keltainen kolmio näyttää jalkojen suunnan (yli ±45°: nuoli reunassa) ja lukema `LEGS R/L xxx°`. Torson kiertomittari poistui tähtäimen vierestä.
- Nopeus poistettu vasemmasta paneelista (näkyy tähtäimen vieressä). Tehtävän otsikko varoitusten alle, pienempi.
- **Lämpökamera (I)** zoom-ikkunassa: oma 112×78-renderöintikohde, pehmeä skaalaus, anturikohina ja kiinteä sarakekuvio, valkoinen = kuuma.
  Lämpötila kappaleittain ohitusmateriaalilla (`thMat`, `onBeforeRender`-koukku): robotti signaalin `sig.ir` mukaan (osakohtaiset kertoimet, romu jäähtyy),
  maasto aurinkoon päin lämpimämpi, lumi kylmä, puut viileitä, ohjukset, ammukset, räjähdykset ja soihdut kuumia. Usvan läpi näkee, mutta tunnistus on hitaampaa (karkea kuva, `THERM.idMul`).
- **Sää** (`WX`): 40 %:n todennäköisyydellä sataa tehtävän alussa. Sade näkyy viivoina (varjostin liikuttaa niitä, ei prosessorityötä), lähentää sumua,
  vaimentaa IR:ää matkan mukaan (anturit, EWR, IR-ohjusten hakupää, lämpökamera), tasoittaa pintojen lämpöeroja ja peittää askelten äänen.
- **Monispektrinen savu (M, 3 kpl)**: kolme pilveä torson suuntaan. Peittää näön, IR:n, lämpökameran, optisen tunnistuksen ja IR-ohjuksen hakupään (läpäisy `smokeT` = exp(−tiheys × matka pilvessä)).
  Tutkaa vaimentaa vain 15 %. Lämpökameralle pilvi on läpinäkymätön pallo kerroksessa 1, jota pääkamera ei piirrä.
- Mittaus (ohjelmistorenderöinti, kohinainen): normaali 3,2 ms, zoom 3,2–5,5 ms, lämpökamera 6,4 ms, sade 4,9 ms.
- Seuraavaksi: ohjaamon 3D-mallin hiominen.

## Ohjaamon mittaristo (v0.5.2)

- Mallina hävittäjän ohjaamo: syvennetyt monitoiminäytöt (SYS, WPN) kehyksineen, joissa painikkeet sivuilla ja alhaalla, kirkkausnuppi ja keinukytkin.
- Tutka (RDR) ja EWR omilla levyillään: viistetty metallirengas, kolme ristipääruuvia ja INT-säätönuppi kulmassa. Ruuvien ja nuppien kulmat arvotaan kiinteällä hashilla, joten ne eivät välky.
- Merkkivalorivit näyttöjen yläpuolella palavat pelin tilan mukaan: MSL (vilkkuu), LOCK, RDR, LINK | HEAT (vilkkuu), ECM, THRM, SMK.
- Leveällä näytöllä reunoilla on vipukytkinpaneelit (RADAR, ECM, THERMAL, VOICE). Vipu näyttää todellisen tilan, ja valittu asento on kirkkaana.
- Kojelaudalla on harjatun metallin kuvio ja alustalevyjen saumat ruuveineen, ja ikkunapilareissa varjoreuna.
- Staattiset osat piirretään välimuistikankaalle vain koon muuttuessa. Tekstit, merkkivalot, vivut ja lasin heijastus piirretään joka kehys (GRAFIIKKAOHJE 4). Kehysaika ennallaan (~3 ms ohjelmistorenderöinnissä).
- Kapealla näytöllä (1024 px) asekentissä on lyhyet nimet ja signaalipalkeissa alkukirjaimet. Kojelauta on 26 % näytön korkeudesta.

## Maaston piirron optimointi (v0.5.3)

- Maasto, puut ja kivet jaetaan 7×7 lohkoon. Kehyksessä piirretään vain lohkot, jotka ovat sumun kantaman (+40 m) sisällä ja näkökartiossa (three.js frustum culling lohkoittain).
- Sumu lasketaan etäisyytenä kamerasta (ei syvyytenä), joten lohkot eivät ilmesty ruudun reunoille näkyvästi.
- Kaukaiset puut (>500 m) piirretään kevyemmällä mallilla. Varjokartta piirretään vain lähilohkoista.
- Säteen osumat (castRay) testataan vain maaston esteisiin (blockMeshes), ei koko näkymään.
- Keskinäkymä: kolmioita 85,6 k → 28,5 k. Piirtokutsuja tulee enemmän (6 → 60). Shift+F-mittarissa näkyvät nyt myös piirtokutsut ja kolmiot.
- Jatkoideat: mechien osien yhdistäminen nivelryhmittäin (suurin säästö piirtokutsuissa), kevyemmät ääriviivat, maaston LOD ja helmat, varjokartan säätö ja dynaaminen resoluutio.

## Ohjaamo 3D:nä, vapaa katselu, omat ohjaimet ja uudet vastatoimet (v0.6)

- **3D-ohjaamo**: kapea etuikkuna työntyy eteen, sivuikkunat ovat 45° kulmassa (sivuseinien takaikkunat poistettiin v0.6.1:ssä turhina). Katossa on kulkuluukku (varoitusraidat, käsipyörä, saranat ja kahvat). Lisäksi sivukonsolit kytkimineen, takaseinässä sammutin. Kaikki on yksi yhdistetty verkko eli yksi piirtokutsu. Valaistus on leivottu värikärkiin (ei valolähteitä). Ohjaamo on omalla kerroksellaan, joten zoom- ja lämpökamera eivät näe sitä. 2D-pilarit ja yläpalkki poistettu.
- **Vapaa katselu**: pidä keskinappia tai vasenta Altia ja liikuta hiirtä, tai käytä nuolinäppäimiä. Sivuille 150°, ylös 80°, alas 35°. Katse palaa eteen, kun nappi vapautetaan. Kojelaudan 2D-mittaristo siirtyy katseen mukana (ohjaamoon kiinnitetyn pisteen projektio). Kompassi ja varoitukset pysyvät kypäränäytössä. Tähtäin ja zoom-ikkuna piiloutuvat, kun tähtäyspiste ei ole ruudulla.
- **Omat ohjaimet**: Controls valikosta ja taukoruudusta. Jokaiselle toiminnolle voi asettaa kaksi näppäintä, hiiren napin tai rullan (rulla vain painallustoiminnoille). Jo käytössä oleva näppäin vaihtaa paikkaa. Asetukset tallentuvat selaimeen. Valikon ohjeet ja HUDin näppäinmerkinnät luetaan sidonnoista.
- **Vastatoimet**: soihtuja 60 ja silppua 100. Jokainen painallus laukaisee kaksi, vuorotellen vasemmalle ja oikealle.
  - Soihdut lentävät kaarena 135° torson suunnasta (takaviistoon) noin 2,5 × mechin korkeuteen (~41 m). Ne palavat 5,5 s, jättävät valkoisen savuvanan ja ovat lämpökameralle kuumia. Harhautettu IR-ohjus seuraa liikkuvaa soihtua.
  - Silppukranaatit lentävät etuviistoon (±45°) ja aukeavat lakipisteessä noin 3 × mechin korkeudessa pamauksella. Kimaltavat alumiinisuikaleet leijuvat hitaasti alas (~2 m/s, noin 18 s). Tutkaohjukset ja lukitukset harhautuvat vasta, kun pilvi aukeaa.
- Kehysaika ennallaan: 2,8 → 3,0 ms ohjelmistorenderöinnissä, piirtokutsuja +1.

## Ohjaamo pilotin mittoihin ja pilotin malli (v0.6.1)

- Ohjaamo on mitoitettu 185 cm pitkälle, normaalivartaloiselle pilotille hävittäjän ohjaamon kokoiseksi: hytti 1,0 m leveä, katto 0,36 m silmän yläpuolella ja etuikkuna 0,8 m silmästä (±24°). Sivuikkunat ovat 45° kulmassa, muut seinät umpinaiset. Takaikkunat poistettu: omia soihtuja ja silppua ei tarvitse nähdä, muiden laukaisemat näkyvät edestä.
- Mitoituksen pohjana istuva silmäkorkeus 0,84 m, hartioiden leveys 0,50 m, kyynär 0,24 m istuimesta, lantiosta polveen 0,63 m ja sääri 0,50 m. Istuimessa on 10° selkänojan kallistus ja niskatuki, polkimet ovat lattialla, polvitila mittariston alla.
- Pilotin 3D-malli: lentohaalari, olka- ja lantiovaljaat soljen kanssa, polvilauta, reisitasku, nimilappu, hanskat ja saappaat. Pää ja kypärä visiireineen ovat omana osanaan ja piilossa ohjaamonäkymässä (kamera = pilotin silmät).
- Oikea käsi on ohjaussauvalla oikealla konsolilla, vasen kaasuvivulla vasemmalla. Sauva kallistuu käännöksen mukaan ja kaasuvipu liikkuu kaasun mukaan.
- Seinät ovat nyt alle 0,5 m päässä silmästä, joten ohjaamo piirretään omana kohtauksenaan omalla kameralla (lähitaso 2 cm) syvyyspuskurin tyhjennyksen jälkeen. Pääkameran lähitaso ja syvyystarkkuus pysyvät ennallaan. Piirtokutsuja on +4 (ohjaamo, pilotti, sauva, vipu), kehysaika ennallaan (~2,5–3 ms).

## Sivuikkunat pilotin sivulle (v0.6.2)

- Mallina taisteluhelikopterin ohjaamo. Etuviistojen 45° ikkunoiden jälkeen sivuikkunat jatkuvat suoraan pilotin sivulle istuimen selkänojan linjaan (0,2 m silmän takana). Ennen ne loppuivat hassusti pilotin eteen. Ikkunan takareunassa on B-pilari, ja sen takana seinä on umpinainen.
- Ikkunoiden karmeissa ja B-pilarissa on niittirivit (kevyt 5-sivuinen kupu, ~30 kolmiota). Mittariston päällä on häikäisysuoja reunalistoineen ja sivuikkunoiden yläpuolella tartuntakahvat.
- Ohjaamo ja pilotti ovat yhteensä noin 8 800 kolmiota. Kehysaika ennallaan.

## Taisteluhelikopterin kuomu (v0.6.3)

- Ohjaamo ei enää näytä traktorin hytiltä. Mallina taisteluhelikopterin ohjaamo:
  - Tasolevyistä koottu kuomu: tuulilasi kallistuu taakse (alareuna 0,86 m, yläreuna 0,52 m silmästä), ja sivulasit kallistuvat sisäänpäin (leveys 1,0 m alhaalla, 0,8 m ylhäällä).
  - Viistot pilarit ja karmit niittiriveineen. Pinnat ovat vapaita nelikulmioita, joten kaltevat seinät ja katto sulkeutuvat ilman rakoja.
  - Sivulasin alareuna laskee eteenpäin: selkänojan kohdalla −0,36 m ja viistolasin kulmassa −0,52 m silmästä, joten sivulle ja alas näkee kuten helikopterista.
  - Katon etuosassa on lasitettu kattoikkuna poikki- ja keskipuitteineen, ja kehyksessä kuomun punainen irrotuskahva. Oven kohdalla on jakopuite sivulasissa.
  - Istuimessa on khakinen pehmuste ja tummat panssaroidut sivusiivet. Kattoluukkua siirrettiin 5 cm taaksepäin kattoikkunan tieltä.
- Kehysaika ennallaan (vertailu edelliseen versioon 2,7–3,9 vs 2,8–3,5 ms).

## Ulko- ja sisämallin yhtenäisyys, pelin työnimi (v0.6.4)

- Pelin työnimi on nyt **Työttömät Rellestää** (sivun otsikko ja valikko). Lopullinen nimi mietitään myöhemmin.
- Kuomun runko (karmit, pilarit, kaltevat seinät, katto, kattoikkuna, lattia) rakennetaan yhdellä funktiolla `canopyShell`, jota käyttävät sekä ohjaamonäkymä että mechin ulkomalli. Muoto pysyy samana, kun sitä muutetaan.
- Ulkomallissa ikkunoissa on tummennettu lasi ja katolla luukun kansi joukkueen väreissä. Sisämallissa ovat lisäksi niitit, kahvat, konsolit, istuin ja pilotti. Ulkokuomun geometria tehdään kerran joukkuetta kohden.
- Vanha laatikkopää (2,8 × 1,5 m) poistettu. Kuomu on osuma-alue 'hd'.
- Ohjaamo on torson etuyläkulmassa. Pilotin silmäpiste on taulukossa `HIP[jalat].eye` (torson koordinaateissa), ja sitä käyttävät sekä kamera että ulkomallin sijoitus. Siksi sisältä nähdyt ikkunat ovat oikeasti torson ulkopuolella.
- Huomio: oikeassa mittakaavassa 1 m leveä ohjaamo on 16,5 m mechin päällä pieni koppi. Jos halutaan näyttävämpi pää, kuomun ympärille voi lisätä panssaroidun suojarungon (ei vaikuta sisänäkymään).

## Ohjaamo torson etupintaan (v0.6.5)

- Ohjaamoa laskettiin, jotta kuomun katto on torson yläreunan tasossa. Ohjaamo työntyy torson etupinnalta kuin helikopterin nokka. Silmäpiste ihmisjalkaisella 3,44 m ja lintujalkaisella 3,14 m torson origosta (ennen 4,9 / 4,5). Pilotin silmä on noin 1,5 m aiempaa alempana.
- Optisen tunnistuksen testi tähtää nyt kohteen keskelle oikealta silmäkorkeudelta. Aiemmin se tähtäsi väärältä korkeudelta jättiläisen jalkoihin, mikä selitti 350–550 m:n epävakaat tulokset. Nyt tunnistus onnistuu 200, 350 ja 550 m:stä.

## Kuomun kevyt panssari (v0.6.6)

- Ulkomallin kuomun ympärille lisättiin `canopyArmor`, jonka mitat ovat `CKA`-taulukossa. Panssari koostuu alaosan kaukalosta, joka kallistuu hieman sisäänpäin, ja leuasta, joiden yläreunassa on joukkueen korostevärinen lista. Lisäksi umpinaisten takasivujen päällä on poskilevyt. Ikkunat jäävät näkyviin aukoiksi.
- Panssari on vain ulkomallissa. Se on ikkunoiden alareunan alapuolella ja takasivujen päällä, joten sisänäkymä ei muutu. Geometria tehdään kerran joukkuetta kohden kuten kuomussa, joten kehysaika ei muutu. Pelin panssariarvot (`ARMOR_BASE.hd`) ovat ennallaan.

## Tuhoutuva maasto (v0.7)

- **Puut ja rakennukset:** ovat edelleen yhdistetyissä verkoissa (piirtokutsuja ei tule lisää). `mergeParts` tallentaa jokaisen osan verteksialueen, ja tuhoutuessa vain kappaleen omat verteksit muunnetaan matriisilla (`xformProp`). Alkuperäiset tiedot otetaan talteen vasta ensimmäisellä muutoksella.
- **Puut:** kaatuvat poispäin räjähdyksestä ja asettuvat rinteen mukaan. Lähellä räjähdystä ne hiiltyvät ja voivat palaa hetken. Robotti tallaa puut kulkusuuntaansa. Kaatunut puu ei enää peitä (`COVER`-ruudun peittävyys palautuu).
- **Rakennukset:** kestävät vaurioita (`DESTR.bldHp`) ja sortuvat raunioksi: litistyvät, kallistuvat ja hiiltyvät. Sortuessa syntyy pölypilvi ja jyrinä, ja rauniot palavat 18–28 s. Törmäyssäde pienenee.
- **Osumajäljet:** yksi instanssiverkko (enintään 180 jälkeä rengaspuskurissa) maaston normaalin suuntaisena. Koko asekohtaisesti (laser, tykki, ohjus, robotin tuho). Osa ohjus- ja tykkijäljistä savuaa 3–9 s. Jäljet piilotetaan lämpökuvasta.
- **Vauriot ja kestot:** kaikki säteet, vauriot ja kestot ovat `DESTR`-taulukossa. Tulipalojen hiukkasia ei tuoteta yli 650 m:n päässä. Uusi tehtävä palauttaa maailman (`resetWorld`).
- **Suorituskyky:** kehysaika ennallaan (noin 3,7 ms SwiftShaderilla, ennen ja jälkeen).

## Kampanja "Severance Package" (v0.8)

- **Tarina:** Kaamos Defence meni konkurssiin, ja lentäjät saivat erorahan sijaan robottinsa. Vartio Corp haluaa ne takaisin.
- **Tehtävät:** kuusi tehtävää (`CAMPAIGN`, `MISSIONS.c1`–`c6`):
  1. Severance Package: tiedustelu
  2. Unpaid Overtime: varastoiskua
  3. Hostile Takeover: puolustus
  4. Performance Review: Auditorin metsästys
  5. Exit Interview: vaativa tiedustelu
  6. Golden Parachute: hyökkäys
- **Uudet tavoitelajit:**
  - `destroy`: n rakennusta lähimpänä pistettä. HUDissa näkyy TARGET-merkki, ja ensimmäinen tuho nostaa hälytyksen.
  - `hvt`: nimetty kohde. Etsintäalue näkyy, kunnes kohde on tunnistettu.
  - `all`: kaikki viholliset.
  - Tehtävä ilman poistumistavoitetta ja aaltoja päättyy, kun päätavoitteet on tehty. Aallot ovat tehtäväkohtaisia (`mission.waves`).
- **Pysyvä tila** (localStorage `tyottomat.campaign.1`):
  - **Rahat:** tehtävän palkkio vain ensimmäisestä voitosta, lisäksi tuhotuista vihollisista ja bonustavoitteista. Heittoistuimesta pelastusmaksu.
  - **Siipimiehet:** kaatunut pysyy poissa, ja tilalle voi palkata alokkaan. Alokas on hieman epätarkempi, ja häirintävastuu siirtyy hänelle.
  - **Varusteet** (`UPG`) koskevat koko osastoa: panssari, jäähdytys, harhautteet ja ampumatarvikkeet.
- **Kampanjaruutu:** tehtävälista (tehdyt voi pelata uudelleen), tehtävän tarina ja tavoitteet, osaston kokoonpano ja varustekauppa. Loppuruudussa näkyy tilitys.
- **Yksittäistehtävät** toimivat kuten ennen.

## WebRTC-selvitys moninpeliä varten (ei toteutettu)

- Testisivu: `webrtc-test/index.html`. Se tarkistaa RTCPeerConnection-rajapinnan, yhteyden luonnin, paikallisen datakanavan (ping–pong) ja julkisen osoitteen haun STUNilla.
- **claude.ai-artifact:** ei toimi. Katselimen hiekkalaatikossa `RTCPeerConnection` on `undefined`, ja julkaisuohje kieltää WebRTC:n erikseen (samoin WebSocketin ja fetchin muihin osoitteisiin). Artifact-versioon moninpeliä ei siis voi tehdä.
- **Tavallinen Chromium** (sama moottori kuin Windows-version WebView2): rajapinta ja datakanava toimivat, ping–pong 1,4 ms. STUN epäonnistui vain pilvitestikoneen verkon takia (vain HTTPS ulos). Kotiverkossa STUN pitää testata erikseen.
- **Johtopäätös:** moninpeli tehdään Windows-versioon (Neutralino/WebView2) tai tavalliselle verkkosivulle, ei artifactiin.

## Windows-versio (v0.8)

- `desktop/build.sh` yleistettiin pelikohtaiseksi (kolmas argumentti `paljun` tai `mech`). Paljun herran paketti syntyy ennallaan, tiedostokoot ovat identtiset.
- Mech-pelin asetukset ovat kansiossa `desktop/mech/`: Neutralinon asetukset (ikkuna 1440×900, otsikko), LUEMINUT.txt ja kuvake. Kuvake on renderöity pelistä.
- Paketissa ovat `index.html`, paikallinen `three.min.js` ja lisenssi, joten peli toimii ilman nettiä. Testattu puretusta arkistosta http-palvelimella ilman verkkoa: kampanja käynnistyy eikä virheitä tule. Vain Google-fontti korvautuu järjestelmän fontilla.
- Jaettava lataus: `lataa/TyottomatRellestaa-Windows.zip`. Rakennetaan uudelleen aina, kun `mech/index.html` muuttuu ja Windows-versio halutaan päivittää.

## VR, vaihe 1: WebXR-tila ja selainkäynnistin (v0.9, testaamatta laitteella)

- **WebXR-tila:** pelilogiikka käyttää yhä `camera`-oliota. VR-piirto tehdään `xrCam`-kameralla, joka on `vrRig`-rungon lapsi. Runko asetetaan joka kehys pilotin silmään torson suuntaan. Viitetila on `local` (istuen, alkuasento = silmä). Ohjaamo piirretään omalla rungollaan (`ckRig`), ja molemmilla kameroilla on sama lähi- ja kaukotaso (0,1 / 2600 m).
- **Mukavuus:** VR:ssä ei kameran heiluntaa, tärinää, kallistusta eikä hiiren vapaata katselua; pää kääntyy laseilla. Piirtosilmukka käyttää `renderer.setAnimationLoop`-kutsua, joten lasien kehystahti ohjaa peliä.
- **Väliaikaiset ratkaisut:** 2D-mittaristo näkyy kojelaudan paneelina 15 Hz:n tahdilla (vaihe 2 siirtää mittarit oikeisiin näyttöihin), tähtäin on 3D-renkaana tähtäyspisteessä, eikä zoom-ikkunaa ole.
- **Käyttö:** valikon "VR: on" -kytkin (näkyy vain, kun selain tukee VR:ää) aloittaa tehtävät laseissa. Esc poistuu VR:stä ja avaa tauon, josta "Resume in VR" palaa laseihin. Tehtävän loppu palauttaa näytölle. Näppäimistö ja hiiri ohjaavat edelleen (Touch-ohjaimet vaiheessa 3).
- **Windows:** Neutralinon WebView2:ssa ei ole WebXR:ää. "Play in VR (opens browser)" avaa saman paikallisen osoitteen oletusselaimessa (`Neutralino.os.open`, asetukset `enableNativeAPI`, `nativeAllowList: os.open`, `injectGlobals`, `injectClientLibrary`). Paketti rakennetaan uudelleen vasta testauksen jälkeen.
- **Testaus:** regressiotestit menevät läpi, kehysaika ennallaan, ja VR-napit ovat piilossa ilman VR-laitetta. VR-polkua ei voitu testata tässä ympäristössä: Quest-emulaattorin (IWER) käyttö ja Neutralinon Linux-ohjelman ajo estettiin.

## Vihollisen piiloleikki ja sivukohteet (v0.10)

- **Hälytystaso piiloon:** pelaaja ei näe vihollisen tilaa. HUDin tila- ja epäilyrivit, loppuruudun "Enemy status" sekä COMMAND- ja COMPUTER-ilmoitukset hälytyksestä on poistettu. SYS-paneelin HIDDEN/SUSPECTED/DETECTED (vihollisen tieto pelaajasta) on vaihdettu omaan signaaliarvioon QUIET/NOTICEABLE/LOUD. Tilan voi päätellä vain siepatusta radioliikenteestä ja vihollisen käytöksestä. Tavoite "Do not trigger the alarm" on poistettu, koska sen epäonnistuminen paljastaisi hälytyksen.
- **Kuuntelu ja etsintä (`HUNT`, `huntGoal`):** partio pysähtyy välillä 4–7 s kuuntelemaan (seisminen anturi toimii vain paikallaan) ja hetkeksi myös reittipisteillä. Heikko kontakti johtaa siihen, että vihollinen pysähtyy, kääntää katseensa ja ilmoittaa radiossa. Sitten se kävelee rauhallisesti paikalle ja pysähtyy välillä kuuntelemaan. Paikalla se haravoi kaksi pistettä 90 m säteellä ja palaa partioon. Linkin kautta jaettu heikko kontakti tarkistetaan vain epäilyn aikana ja alle 300 m päästä, jotta koko kartta ei säntää samaan pisteeseen. Kadotettu kohde tarkistetaan viimeisestä tunnetusta paikasta.
- **Hälytys raukeaa:** kun kukaan ei ole nähnyt sinisiä 90 sekuntiin, tila laskee epäilyksi ja johtaja ilmoittaa radiossa paluusta partioon. Puolustustehtävissä hälytys ei raukea. Piiloutuminen kannattaa siis myös hälytyksen jälkeen.
- **Sivukohteet:** kampanjan tehtävissä on pääkohde ja 1–2 vapaaehtoista sivukohdetta. Sivukohde on rakennus (`destroy` + `need:1`) tai nimetty mech (`hvt` + `tag`). Ne merkitään himmeämmällä SIDE TARGET -merkillä. Sivukohde maksaa bonuksen voitosta, ja `loot`-varuste saadaan, kun pilotti pääsee kotiin (voitto tai vetäytyminen).
- **Erikoisvarusteet (`LOOT`):** APDS-ammukset (c1), laserin kryojäähdytys (c2), pitkän kantaman tutkaohjukset (c3), tandemkärjet ja nopea laser (c4), prototyyppioptiikka (c5). c6:n sivukohde antaa vain rahaa. Varusteet koskevat koko osastoa: `applyUpgrades` kopioi aseen arvot mechille ja kertoo ne, joten jaettu `WPN` pysyy ennallaan. Saatu varuste näkyy kampanjaruudun varustelistassa ja tehtävän tiedoissa ("recovered").
- **Testit:** kuuntelu → tarkistus → haravointi → partio -kierto, hälytyksen raukeaminen ja kampanjan läpikäynti saaliineen. Kehysaika on ennallaan (3,6 / 3,7 ms ennen).

## Hidas kulku palkitsee: ajokuorma (v0.10.1)

- **`DRIVE`-taulukko:** reaktorin ja moottorien kuorma `m.load` seuraa arvoa (nopeus/huippunopeus)² noin 8 s viiveellä. Kuuma reaktori ei siis jäähdy heti pysähdyttäessä.
- **Seisminen signaali:** askelten maatärinä kasvaa nopeuden neliönä (`sndExp`). Puolella nopeudella tärinä on neljäsosa täydestä, ennen se oli puolet.
- **Lämpösignaali:** kiinteä liikelisä (0,15 × nopeus) on korvattu kuormalla (0,35 × load). Täysi vauhti lämmittää enemmän kuin ennen ja hiipiminen vähemmän. Kuorma tuottaa myös lämpöä (4/s × load), joten täydellä vauhdilla ammuttaessa jäähdytyksen varaa on vähemmän.
- **Mitattu:** nopeudella 7,7 m/s tärinä on 0,20 ja nopeudella 14,7 m/s 0,73. Pysähtymisen jälkeen lämpösignaali laskee 0,28 → 0,24 noin 6 sekunnissa. Kehysaika 3,4 ms.
