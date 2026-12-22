/* ==========================================================================
   Re:COUNTER — Sub-site: Rankingi (Oceny Odcinków 1–10, Tier Lista, Postacie)
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-Quiz/",
    cut: "https://niekapi.github.io/Re-Cut/",
    if: "https://niekapi.github.io/Re-IF/",
    dle: "https://niekapi.github.io/Re-DLE/"
  };

  // Komplet 48/48 gotowych portretów postaci w assets/img/chars/<id>.jpg
  const CHARACTER_IMAGES_ENABLED = true;

  const STORAGE_KEYS = {
    epRatings: "recounter_ep_ratings_v1",
    epTiers: "recounter_ep_tiers_v1",
    charRatings: "recounter_char_ratings_v1",
    charTiers: "recounter_char_tiers_v1",
    customChars: "recounter_custom_chars_v1",
    audioVol: "recounter_audio_vol_v1",
    audioPaused: "recounter_audio_paused_v1",
    audioTrack: "recounter_audio_track_v1",
    audioTime: "recounter_audio_time_v1",
    audioTs: "recounter_audio_ts_v1"
  };

  const PLAYLIST = [
    { file: "assets/audio/Memento.mp3", title: "Memento", subtitle: "nonoc · Re:Zero S2 ED1" },
    { file: "assets/audio/Greatest_Battle.mp3", title: "Takt of Heroes", subtitle: "Re:Zero Battle OST" },
    { file: "assets/audio/Reweave.mp3", title: "Reweave", subtitle: "Konomi Suzuki · Re:Zero S3 OP" },
    { file: "assets/audio/NOX_LUX.mp3", title: "NOX LUX", subtitle: "MYTH & ROID · Re:Zero S3 ED" },
    { file: "assets/audio/Rondo_of_Love_and_Darkness.mp3", title: "Rondo of Love & Darkness", subtitle: "Kenichiro Suehiro · Re:Zero S1 OST" }
  ];

  const TIERS = [
    { key: "S", label: "Mistrzostwo" },
    { key: "A", label: "Świetny" },
    { key: "B", label: "Bardzo dobry" },
    { key: "C", label: "Średni" },
    { key: "D", label: "Słabszy" }
  ];

  // =========================================================================
  // PEŁNA LISTA 85 ODCINKÓW (S1–S4) Z KRÓTKIMI OPISAMI PRZYPOMINAJĄCYMI
  // =========================================================================
  const SEASONS = [
    {
      id: 1,
      roman: "Sezon I",
      short: "S1",
      episodes: [
        { ep: 1, title: "The End of the Beginning and the Beginning of the End", dur: "49m 30s", recap: "Przeniesienie do Luguniki, spotkanie Emilii i Felt oraz pierwsza śmierć u Elsy." },
        { ep: 2, title: "Reunion with the Witch", dur: "25 min", recap: "Zrozumienie Powrotu przez Śmierć i kolejna próba odzyskania insygniów w magazynie." },
        { ep: 3, title: "Starting Life from Zero in Another World", dur: "25 min", recap: "Walka z Elsą w magazynie łupów i niespodziewane przybycie Reinharda." },
        { ep: 4, title: "The Happy Roswaal Mansion Family", dur: "25 min", recap: "Przebudzenie w posiadłości Roswaala — poznanie Rem, Ram i Beatrice." },
        { ep: 5, title: "The Morning of Our Promise Is Still Distant", dur: "25 min", recap: "Praca lokaja, obietnica randki z Emilią i śmierć z powodu klątwy we śnie." },
        { ep: 6, title: "The Sound of Chains", dur: "25 min", recap: "Opowieść o czerwonym i niebieskim oni oraz atak Rem z morgensternem w lesie." },
        { ep: 7, title: "Natsuki Subaru's Restart", dur: "25 min", recap: "Rozpacz po śmierci Rem, skok z klifu i decyzja, by ocalić wszystkich w rezydencji." },
        { ep: 8, title: "I Cried, Cried My Lungs Out, and Stopped Crying", dur: "25 min", recap: "Załamanie nerwowe Subaru i wzruszająca rozmowa na kolanach Emilii." },
        { ep: 9, title: "The Meaning of Courage", dur: "25 min", recap: "Wyprawa do wioski Arlam, odkrycie klątwy Mabeastów i zniknięcie Rem w lesie." },
        { ep: 10, title: "Fanatical Methods Like a Demon", dur: "25 min", recap: "Uwolnienie demonicznej formy Rem i desperacka walka z watahą Mabeastów." },
        { ep: 11, title: "Rem", dur: "25 min", recap: "Przeszłość bliźniaczek Rem i Ram oraz pokonanie bossa Mabeastów z pomocą Roswaala." },
        { ep: 12, title: "Return to the Capital", dur: "25 min", recap: "Powrót do stolicy na ceremonię Wyboru Królewskiego i prezentacja wszystkich kandydatek." },
        { ep: 13, title: "Self-Proclaimed Knight Natsuki Subaru", dur: "25 min", recap: "Upokarzające wystąpienie w pałacu, pojedynek z Juliusem i kłótnia z Emilią." },
        { ep: 14, title: "The Sickness Called Despair", dur: "25m 45s", recap: "Powrót do posiadłości, odkrycie Kultu Wiedźmy i masakra w wiosce Arlam." },
        { ep: 15, title: "The Outside of Madness", dur: "26 min", recap: "Pierwsze spotkanie Petelgeuse, tortury Rem i zamarznięty finał z wielkim Puckiem." },
        { ep: 16, title: "The Greed of a Pig", dur: "25 min", recap: "Bezowocne błaganie o pomoc — zimna lekcja od Crusch, Priscilli i Anastazji." },
        { ep: 17, title: "Disgrace in the Extreme", dur: "25 min", recap: "Atak Białego Wieloryba, wymazanie Rem z pamięci i śmierć Emilii po zdradzeniu tajemnicy." },
        { ep: 18, title: "From Zero", dur: "26 min", recap: "Kultowa rozmowa na placu — przemowa Rem i odbudowa Subaru „Od zera”." },
        { ep: 19, title: "Battle Against the White Whale", dur: "25 min", recap: "Sojusz z obozami Crusch i Anastazji oraz start wielkiego polowania na Wieloryba." },
        { ep: 20, title: "Wilhelm van Astrea", dur: "25 min", recap: "Bitwa pod drzewem Flügela, przeszłość Wilhelma i Theresii oraz podział Wieloryba na trzy." },
        { ep: 21, title: "A Wager That Defies Despair", dur: "25 min", recap: "Zwalenie drzewa Flügela, zabicie Białego Wieloryba i pożegnanie z Rem." },
        { ep: 22, title: "A Flash of Sloth", dur: "25 min", recap: "Atak na kryjówkę Kultu Wiedźmy, odkrycie „Palców” i współpraca z Juliusem." },
        { ep: 23, title: "Nefarious Sloth", dur: "25 min", recap: "Zasadzka w lesie, opętanie Subaru przez Petelgeuse i tragiczny koniec z ręki Felixa." },
        { ep: 24, title: "The Self-Proclaimed Knight and the Greatest Knight", dur: "25 min", recap: "Ostatnia pętla — ewakuacja wioski, rozbicie zasadzki i pogodzenie z Juliusem." },
        { ep: 25, title: "That's All This Story Is About", dur: "27 min", recap: "Ostateczne pokonanie Petelgeuse, rozbrojenie bomb w powozie i wyznanie Emilii." }
      ]
    },
    {
      id: 2,
      roman: "Sezon II",
      short: "S2",
      episodes: [
        { ep: 1, title: "Each One's Promise", dur: "29 min", recap: "Atak Regulusa i Leya na konwój, zapomnienie Rem i nowy punkt zapisu po walce z Kultem." },
        { ep: 2, title: "The Next Location", dur: "26 min", recap: "Spotkanie Frederiki w posiadłości i wyjazd po mieszkańców ewakuowanych do Sanktuarium." },
        { ep: 3, title: "The Long-Awaited Reunion", dur: "27 min", recap: "Przybycie do Sanktuarium, spotkanie Garfiela i pierwsza Herbaciarnia Wiedźmy z Echidną." },
        { ep: 4, title: "Parent and Child", dur: "29 min", recap: "Pierwsza Próba Subaru — powrót do rodzinnego domu i wzruszające pożegnanie z rodzicami." },
        { ep: 5, title: "A Step Forward", dur: "27 min", recap: "Reakcja Emilii na Próbę, tajemnica bariery Sanktuarium i atak Elsy w rezydencji." },
        { ep: 6, title: "The Maiden's Gospel", dur: "26 min", recap: "Powrót do rezydencji po ratunek, zdrada Meili i pojedynek Frederiki z Elsą." },
        { ep: 7, title: "Friend", dur: "26 min", recap: "Rozmowa z Beatrice w bibliotece, uwięzienie Subaru przez Garfiela i ratunek od Otto." },
        { ep: 8, title: "The Value of Life", dur: "26 min", recap: "Śnieg w Sanktuarium, wyznanie Powrotu przez Śmierć Echidnie i makabryczny atak Wielkiego Królika." },
        { ep: 9, title: "Love Love Love Love Love Love You", dur: "26 min", recap: "Złamanie zakazu — nadejście Cienia Zazdrości (Satelli) i pochłonięcie Sanktuarium." },
        { ep: 10, title: "I Know Hell", dur: "26 min", recap: "Ucieczka z pomocą Otto i Garfiela, konfrontacja z Roswaalem i odkrycie jego planu." },
        { ep: 11, title: "The Taste of Death", dur: "26 min", recap: "Rzeź w posiadłości, błaganie Beatrice „zabij mnie” i mroczny finał z załamaną Emilią." },
        { ep: 12, title: "The Witches' Tea Party", dur: "27 min", recap: "Druga Próba („niemożliwa teraźniejszość”) i wielka Herbaciarnia wszystkich 7 Wiedźm." },
        { ep: 13, title: "The Sound That Makes You Want to Cry", dur: "27 min", recap: "Odrzucenie kontraktu Echidny, słowa Satelli „pokochaj siebie” i wsparcie Otto." },
        { ep: 14, title: "STRAIGHT BET", dur: "29m 30s", recap: "Zakład z Roswaalem, zdemaskowanie jego manipulacji i plan ratowania obu lokacji naraz." },
        { ep: 15, title: "Otto Suwen / A Reason to Believe", dur: "29m 30s", recap: "Przeszłość Otto, jego szczera przyjaźń z Subaru i konfrontacja z Garfielem w lesie." },
        { ep: 16, title: "Nobody Can Lift a Quain Stone Alone", dur: "29m 30s", recap: "Walka Subaru i Otto z Garfielem oraz ujawnienie prawdy o jego matce." },
        { ep: 17, title: "A Journey Through Memories", dur: "29m 30s", recap: "Próba przeszłości Garfiela, tajemnica Ryuzu i przełamanie jego dawnej traumy." },
        { ep: 18, title: "The Day Betelgeuse Laughed", dur: "29m 30s", recap: "Pierwsza Próba Emilii — dzieciństwo w lesie Elior, ciotka Fortuna i dawny dobry Geuse." },
        { ep: 19, title: "The Permafrost of the Great Elior Forest", dur: "29m 30s", recap: "Atak Regulusa i Pandory na las Elior, obłęd Geuse’a i zamrożenie całego lasu." },
        { ep: 20, title: "The Beginning of the Sanctuary and the Beginning of the Collapse", dur: "29m 30s", recap: "Przeszłość Roswaala, Echidny i Beatrice — narodziny Sanktuarium i przybycie Hektora." },
        { ep: 21, title: "Reunion of Roars", dur: "29m 30s", recap: "Szturm Elsy i Meili na posiadłość, walka Garfiela z Łowczynią i starcie Ram z Roswaalem." },
        { ep: 22, title: "Happiness Reflected on the Water's Surface", dur: "29m 30s", recap: "Druga i trzecia Próba Emilii (wizje przyszłości) oraz zniesienie bariery Sanktuarium." },
        { ep: 23, title: "Love Me Down to My Blood and Guts", dur: "29m 30s", recap: "Płonąca posiadłość, finał pojedynku Garfiela z Elsą oraz walka Ram i Pucka z Roswaalem." },
        { ep: 24, title: "CHOOSE ME", dur: "29m 30s", recap: "Kultowe „Wybierz mnie!” — wyprowadzenie Beatrice z biblioteki po 400 latach i kontrakt." },
        { ep: 25, title: "Offbeat Steps Under the Moonlight", dur: "29m 30s", recap: "Zniszczenie Wielkiego Królika z Beatrice, pasowanie Subaru na rycerza i taniec pod księżycem." }
      ]
    },
    {
      id: 3,
      roman: "Sezon III",
      short: "S3",
      episodes: [
        { ep: 1, title: "Theatrical Malice", dur: "87 min", recap: "Premiera 90' — wyjazd do Priestelli, zjazd kandydatek i pierwsza makabryczna pętla z Sirius." },
        { ep: 2, title: "Resolution of Ice and Fire", dur: "24 min", recap: "Walka z Sirius na placu, wejście Reinharda oraz pojawienie się Regulusa i porwanie Emilii." },
        { ep: 3, title: "Gorgeous Tiger", dur: "24 min", recap: "Poszukiwania Emilii i poruszające spotkanie Garfiela z jego dawno zaginioną matką." },
        { ep: 4, title: "The Operation to Retake City Hall", dur: "24 min", recap: "Wyprawa po odbicie ratusza, spotkanie Capelli i zakażenie Crusch smoczą krwią." },
        { ep: 5, title: "Muddy Stream", dur: "24 min", recap: "Szalone przemowy Regulusa do Emilii, ciężka rana Subaru i zalanie części Priestelli." },
        { ep: 6, title: "Conditions of the Knight", dur: "24 min", recap: "Narada przed kontratakiem, rozmowa Subaru z Al-em i plan przejęcia wieży transmisyjnej." },
        { ep: 7, title: "The Most Recent Hero and the Most Ancient Hero", dur: "24 min", recap: "Przejęcie głośników i legendarna przemowa Subaru podnosząca na duchu całe miasto." },
        { ep: 8, title: "The Person You Will One Day Fall in Love With", dur: "24 min", recap: "Podział drużyn na czterech Arcybiskupów i przygotowania do wielkiego kontrataku." },
        { ep: 9, title: "City Scramble", dur: "24 min", recap: "Start jednoczesnego szturmu na wieże kontrolne — pierwsze starcia z Arcybiskupami." },
        { ep: 10, title: "The Crusade Against Greed", dur: "24 min", recap: "Wtargnięcie na „ślub” Regulusa — Subaru i Reinhard ruszają na ratunek Emilii." },
        { ep: 11, title: "Liliana Masquerade", dur: "24 min", recap: "Przeszłość Liliany, starcie Priscilli z Sirius i pieśń przełamująca moc Gniewu." },
        { ep: 12, title: "Regulus Corneas", dur: "24 min", recap: "Rozgryzienie sekretu nieśmiertelności Regulusa (serca żon) i jego ostateczna klęska." },
        { ep: 13, title: "Commend of the Warrior", dur: "24 min", recap: "Brutalny pojedynek Garfiela z ośmioramiennym Kurganem i przełamanie własnych granic." },
        { ep: 14, title: "Theresia van Astrea", dur: "24 min", recap: "Bolesne starcie Wilhelma i Reinharda z wskrzeszoną Theresią oraz jej pożegnanie." },
        { ep: 15, title: "A Repulsive Dinner Banquet", dur: "24 min", recap: "Walki z Capellą i Arcybiskupami Obżarstwa — trudne starcie Juliusa, Otto i reszty." },
        { ep: 16, title: "Results of the Battle for Priestella", dur: "24 min", recap: "Pyrrusowe zwycięstwo w Priestelli i szokujący finał — świat zapomniał imię Juliusa." }
      ]
    },
    {
      id: 4,
      roman: "Sezon IV",
      short: "S4",
      episodes: [
        { ep: 1, title: "The Reason I'm Taking You With Me / Gorgeous Tiger Reloaded", dur: "24 min", recap: "Po Priestelli — decyzja o wyprawie do Wieży Plejad po ratunek dla ofiar Obżarstwa." },
        { ep: 2, title: "Overcome Sand Time", dur: "24 min", recap: "Przeprawa przez śmiertelne Wydmy Augria, rój Mabeastów i snajperskie strzały z wieży." },
        { ep: 3, title: "The Keeper of the Watchtower", dur: "24 min", recap: "Dotarcie do Wieży Plejad, spotkanie ekscentrycznej strażniczki Shauli i zasady wieży." },
        { ep: 4, title: "The Asterism of the White Starry Sky", dur: "24 min", recap: "Odkrycie Ksiąg Umarłych w bibliotece Taygeta i tajemnica pierwszej próby wieży." },
        { ep: 5, title: "Stick Swinger", dur: "24 min", recap: "Druga próba — spotkanie Pierwszego Świętego Miecza, Reida Astrei, i brutalna lekcja." },
        { ep: 6, title: "Julius Juukulius", dur: "24 min", recap: "Pojedynek Juliusa z Reidem — upokorzenie i kryzys tożsamości zapomnianego rycerza." },
        { ep: 7, title: "Walking Out of the Convenience Store and Into a Wondrous World", dur: "24 min", recap: "Szokujący zwrot — Subaru budzi się w wieży z całkowitą amnezją po wyjściu ze sklepu." },
        { ep: 8, title: "Who Are You?", dur: "24 min", recap: "Pozbawiony wspomnień Subaru nie ufa nikomu i próbuje zrozumieć, kim jest „Natsuki Subaru”." },
        { ep: 9, title: "Empty Shell", dur: "24 min", recap: "Tajemnicze zgony w wieży, narastająca paranoja i nieudane pętle przetrwania." },
        { ep: 10, title: "Murder Becomes a Habit", dur: "24 min", recap: "Mroczna spirala podejrzeń, zbrodnia w korytarzach wieży i odkrycie roli Meili." },
        { ep: 11, title: "Re:Zero − Starting Life in Another World", dur: "24 min", recap: "Konfrontacja w Korytarzu Wspomnień z Louis Arneb i odzyskanie woli walki." },
        { ep: 12, title: "Talking About What Awaits", dur: "24 min", recap: "Odbudowa zaufania w drużynie i plan równoczesnego pokonania przeszkód wieży." },
        { ep: 13, title: "On Your Feet", dur: "24 min", recap: "Zmasowany szturm Mabeastów, pojawienie się Cienia Zazdrości i walka o przetrwanie." },
        { ep: 14, title: "Five Obstacles", dur: "24 min", recap: "Walka na pięciu frontach naraz: Emilia, Ram, Julius, Beatrice i Subaru kontra zagrożenia wieży." },
        { ep: 15, title: "The Earnest Star", dur: "24 min", recap: "Przełom w mroku wieży i determinacja towarzyszy na skraju całkowitej klęski." },
        { ep: 16, title: "Natsuki Subaru", dur: "24 min", recap: "Wielki powrót prawdziwego Subaru — zjednoczenie wspomnień i odwrócenie losów bitwy." },
        { ep: 17, title: "Good Loser", dur: "24 min", recap: "Ostateczne starcie Juliusa z Reidem i przełomowe zwycięstwo w drugiej próbie." },
        { ep: 18, title: "Ram", dur: "24 min", recap: "Potężny pokaz siły Ram w pojedynku z Leyem Batenkaitosem bez ograniczeń przeszłości." },
        { ep: 19, title: "Shaula / Hero", dur: "45 min", recap: "Finał 45' — próba Emilii ze smokiem Volcanicą na szczycie wieży i pożegnanie Shauli." }
      ]
    }
  ];

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  const ALL_EPISODES = [];
  let overallCounter = 0;
  SEASONS.forEach((season) => {
    season.episodes.forEach((ep) => {
      overallCounter += 1;
      const code = `S${pad2(season.id)}E${pad2(ep.ep)}`;
      ALL_EPISODES.push({
        id: code,
        overall: overallCounter,
        seasonId: season.id,
        seasonShort: season.short,
        ep: ep.ep,
        code,
        shortCode: `${season.short}E${pad2(ep.ep)}`,
        title: ep.title,
        dur: ep.dur,
        recap: ep.recap || "",
        thumb: `assets/img/ep/${code}.jpg`
      });
    });
  });

  const EP_MAP = new Map(ALL_EPISODES.map((e) => [e.id, e]));

  // =========================================================================
  // ROZBUDOWANA LISTA 48 POSTACI RE:ZERO (S1–S4, z placeholderami monogramów)
  // =========================================================================
  const DEFAULT_CHARACTERS = [
    // Obóz Emilii (13)
    { id: "subaru", name: "Natsuki Subaru", initials: "NS", role: "Obóz Emilii · Rycerz", group: "emilia", accent: "#f7f8fc" },
    { id: "emilia", name: "Emilia", initials: "EM", role: "Obóz Emilii · Kandydatka", group: "emilia", accent: "#877ce8" },
    { id: "rem", name: "Rem", initials: "RM", role: "Obóz Emilii · Pokojówka", group: "emilia", accent: "#7ea8f8" },
    { id: "ram", name: "Ram", initials: "RA", role: "Obóz Emilii · Pokojówka", group: "emilia", accent: "#e88da8" },
    { id: "beatrice", name: "Beatrice", initials: "BT", role: "Obóz Emilii · Wielki Duch", group: "emilia", accent: "#e8c47c" },
    { id: "otto", name: "Otto Suwen", initials: "OT", role: "Obóz Emilii · Urzędnik", group: "emilia", accent: "#a8c6a2" },
    { id: "garfiel", name: "Garfiel Tinsel", initials: "GT", role: "Obóz Emilii · Tarcza Sanktuarium", group: "emilia", accent: "#e0b468" },
    { id: "roswaal", name: "Roswaal L. Mathers", initials: "RL", role: "Obóz Emilii · Margrabia", group: "emilia", accent: "#877ce8" },
    { id: "puck", name: "Puck", initials: "PK", role: "Obóz Emilii · Duch Ognia", group: "emilia", accent: "#b8c0d8" },
    { id: "frederica", name: "Frederica Baumann", initials: "FB", role: "Obóz Emilii · Główna Pokojówka", group: "emilia", accent: "#d8c088" },
    { id: "petra", name: "Petra Leyte", initials: "PL", role: "Obóz Emilii · Pokojówka", group: "emilia", accent: "#e8a888" },
    { id: "ryuzu", name: "Ryuzu Meyer", initials: "RZ", role: "Sanktuarium · Reprezentantka", group: "emilia", accent: "#d89eb8" },
    { id: "meili", name: "Meili Portroute", initials: "MP", role: "Obóz Emilii · Władczyni Mabeastów", group: "emilia", accent: "#7ea8d8" },

    // Królewscy / Rycerze (13)
    { id: "felt", name: "Felt", initials: "FL", role: "Kandydatka na Królową", group: "royal", accent: "#e8d078" },
    { id: "reinhard", name: "Reinhard van Astrea", initials: "RV", role: "Obóz Felt · Święty Miecza", group: "royal", accent: "#e05252" },
    { id: "rom", name: "Old Man Rom", initials: "OR", role: "Obóz Felt · Opiekun", group: "royal", accent: "#b8a088" },
    { id: "crusch", name: "Crusch Karsten", initials: "CK", role: "Kandydatka na Królową", group: "royal", accent: "#78c49c" },
    { id: "felix", name: "Felix Argyle", initials: "FA", role: "Obóz Crusch · Uzdrowiciel", group: "royal", accent: "#9cc2e8" },
    { id: "wilhelm", name: "Wilhelm van Astrea", initials: "WV", role: "Obóz Crusch · Demon Miecza", group: "royal", accent: "#c5cbd8" },
    { id: "anastasia", name: "Anastasia Hoshin", initials: "AH", role: "Kandydatka na Królową", group: "royal", accent: "#b49ce8" },
    { id: "julius", name: "Julius Juukulius", initials: "JJ", role: "Obóz Anastazji · Rycerz Duchów", group: "royal", accent: "#9a8cf0" },
    { id: "ricardo", name: "Ricardo Welkin", initials: "RW", role: "Obóz Anastazji · Żelazny Kieł", group: "royal", accent: "#c8a078" },
    { id: "mimi", name: "Mimi Pearlbaton", initials: "MI", role: "Obóz Anastazji · Żelazny Kieł", group: "royal", accent: "#e8b478" },
    { id: "priscilla", name: "Priscilla Barielle", initials: "PB", role: "Kandydatka na Królową", group: "royal", accent: "#e05848" },
    { id: "aldebaran", name: "Aldebaran (Al)", initials: "AL", role: "Obóz Priscilli · Rycerz", group: "royal", accent: "#a8aebf" },
    { id: "heinkel", name: "Heinkel Astrea", initials: "HA", role: "Zastępca Dowódcy Rycerzy", group: "royal", accent: "#c46c6c" },

    // Wiedźmy / Kult Wiedźmy (14)
    { id: "satella", name: "Satella", initials: "ST", role: "Wiedźma Zazdrości", group: "witches", accent: "#877ce8" },
    { id: "echidna", name: "Echidna", initials: "EC", role: "Wiedźma Chciwości", group: "witches", accent: "#f7f8fc" },
    { id: "minerva", name: "Minerva", initials: "MN", role: "Wiedźma Gniewu", group: "witches", accent: "#e8b870" },
    { id: "carmilla", name: "Carmilla", initials: "CM", role: "Wiedźma Pożądania", group: "witches", accent: "#e898b0" },
    { id: "daphne", name: "Daphne", initials: "DP", role: "Wiedźma Obżarstwa", group: "witches", accent: "#b4b9cc" },
    { id: "typhon", name: "Typhon", initials: "TY", role: "Wiedźma Pychy", group: "witches", accent: "#7ec8a8" },
    { id: "sekhmet", name: "Sekhmet", initials: "SK", role: "Wiedźma Lenistwa", group: "witches", accent: "#a870c8" },
    { id: "pandora", name: "Pandora", initials: "PD", role: "Wiedźma Próżności", group: "witches", accent: "#eef0ff" },
    { id: "petelgeuse", name: "Petelgeuse Romanee-Conti", initials: "PG", role: "Arcybiskup Lenistwa", group: "witches", accent: "#72b886" },
    { id: "regulus", name: "Regulus Corneas", initials: "RC", role: "Arcybiskup Chciwości", group: "witches", accent: "#e0243c" },
    { id: "sirius", name: "Sirius Romanee-Conti", initials: "SR", role: "Arcybiskup Gniewu", group: "witches", accent: "#e06448" },
    { id: "capella", name: "Capella Emerada Lugunica", initials: "CP", role: "Arcybiskup Pożądania", group: "witches", accent: "#d85078" },
    { id: "ley", name: "Ley Batenkaitos", initials: "LB", role: "Arcybiskup Obżarstwa", group: "witches", accent: "#9e7c68" },
    { id: "louis", name: "Louis Arneb", initials: "LA", role: "Arcybiskup Obżarstwa (S4)", group: "witches", accent: "#e8d0a8" },

    // Inni (8)
    { id: "elsa", name: "Elsa Granhiert", initials: "EG", role: "Łowczyni Wnętrzności", group: "other", accent: "#e0243c" },
    { id: "fortuna", name: "Fortuna", initials: "FT", role: "Las Elior · Opiekunka Emilii", group: "other", accent: "#a89cf0" },
    { id: "theresia", name: "Theresia van Astrea", initials: "TV", role: "Poprzednia Święta Miecza", group: "other", accent: "#e07070" },
    { id: "liliana", name: "Liliana Masquerade", initials: "LM", role: "Bardka z Priestelli", group: "other", accent: "#e8c488" },
    { id: "shaula", name: "Shaula", initials: "SH", role: "Strażniczka Wieży Plejad (S4)", group: "other", accent: "#e8987c" },
    { id: "reid", name: "Reid Astrea", initials: "RE", role: "Pierwszy Święty Miecza (S4)", group: "other", accent: "#e04848" },
    { id: "patrasche", name: "Patrasche", initials: "PT", role: "Smok Ziemny Subaru", group: "other", accent: "#789888" },
    { id: "kenichi", name: "Kenichi & Naoko Natsuki", initials: "KN", role: "Rodzice Subaru", group: "other", accent: "#b4b9cc" }
  ];

  // =========================================================================
  // STAN APLIKACJI (localStorage)
  // =========================================================================
  let epRatings = loadJson(STORAGE_KEYS.epRatings, {});     // { "S01E18": 10 }
  let epTiers = loadJson(STORAGE_KEYS.epTiers, {});         // { "S01E18": "S" }
  let charRatings = loadJson(STORAGE_KEYS.charRatings, {}); // { "subaru": 10 }
  let charTiers = loadJson(STORAGE_KEYS.charTiers, {});     // { "subaru": "S" }
  let customChars = loadJson(STORAGE_KEYS.customChars, []); // [{ id, name, initials, role, group:"other", accent, custom:true }]

  let activeView = "episodes";
  let epSeasonFilter = "all";
  let epSort = "order";
  let epSearchQuery = "";
  let poolSeasonFilter = "all";
  let selectedTierEpId = null;
  let draggedEpId = null;
  let charGroupFilter = "all";
  let charSort = "score-desc";
  let charSearchQuery = "";
  let charPoolFilter = "all";
  let selectedTierCharId = null;
  let draggedCharId = null;
  let toastTimeout = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // ignoruj
    }
  }

  function getAllCharacters() {
    const customs = Array.isArray(customChars) ? customChars : [];
    return [...DEFAULT_CHARACTERS, ...customs];
  }

  // =========================================================================
  // ELEMENTY DOM
  // =========================================================================
  const el = {
    statEpRated: document.getElementById("stat-ep-rated"),
    statEpAvg: document.getElementById("stat-ep-avg"),
    statEpTiered: document.getElementById("stat-ep-tiered"),
    statCharRated: document.getElementById("stat-char-rated"),
    statCharAvg: document.getElementById("stat-char-avg"),
    statCharTiered: document.getElementById("stat-char-tiered"),

    btnExportJson: document.getElementById("btn-export-json"),
    inputImportJson: document.getElementById("input-import-json"),

    seasonAvgGrid: document.getElementById("season-avg-grid"),
    epSeasonFilter: document.getElementById("ep-season-filter"),
    epSearch: document.getElementById("ep-search"),
    epSort: document.getElementById("ep-sort"),
    episodeRatingList: document.getElementById("episode-rating-list"),

    btnExportEpPng: document.getElementById("btn-export-ep-png"),
    btnAutofillTiers: document.getElementById("btn-autofill-tiers"),
    btnClearTiers: document.getElementById("btn-clear-tiers"),
    tierSelectionBar: document.getElementById("tier-selection-bar"),
    tierSelTitle: document.getElementById("tier-sel-title"),
    tierSelRecap: document.getElementById("tier-sel-recap"),
    btnCancelTierSel: document.getElementById("btn-cancel-tier-sel"),
    tierBoard: document.getElementById("tier-board"),
    poolCount: document.getElementById("pool-count"),
    poolSeasonFilter: document.getElementById("pool-season-filter"),
    tierPool: document.getElementById("tier-pool"),

    charFilter: document.getElementById("char-filter"),
    charSearch: document.getElementById("char-search"),
    charSort: document.getElementById("char-sort"),
    btnToggleAddChar: document.getElementById("btn-toggle-add-char"),
    addCharForm: document.getElementById("add-char-form"),
    newCharName: document.getElementById("new-char-name"),
    newCharRole: document.getElementById("new-char-role"),
    btnCancelAddChar: document.getElementById("btn-cancel-add-char"),
    charactersGrid: document.getElementById("characters-grid"),

    btnExportCharPng: document.getElementById("btn-export-char-png"),
    btnAutofillCharTiers: document.getElementById("btn-autofill-char-tiers"),
    btnClearCharTiers: document.getElementById("btn-clear-char-tiers"),
    charTierSelectionBar: document.getElementById("char-tier-selection-bar"),
    charTierSelTitle: document.getElementById("char-tier-sel-title"),
    btnCancelCharTierSel: document.getElementById("btn-cancel-char-tier-sel"),
    charTierBoard: document.getElementById("char-tier-board"),
    charPoolCount: document.getElementById("char-pool-count"),
    charPoolFilter: document.getElementById("char-pool-filter"),
    charTierPool: document.getElementById("char-tier-pool"),

    audioBar: document.getElementById("audio-bar"),
    audioToggle: document.getElementById("audio-toggle"),
    audioTrackBtn: document.getElementById("audio-track-btn"),
    audioTrackName: document.getElementById("audio-track-name"),
    audioTrackIdx: document.getElementById("audio-track-idx"),
    audioNext: document.getElementById("audio-next"),
    audioVolume: document.getElementById("audio-volume"),
    audioProgressTrack: document.getElementById("audio-progress-track"),
    audioProgressFill: document.getElementById("audio-progress-fill"),
    audioProgressThumb: document.getElementById("audio-progress-thumb"),
    audioProgressTooltip: document.getElementById("audio-progress-tooltip"),
    bgAudio: document.getElementById("bg-audio"),
    toast: document.getElementById("toast")
  };

  function setText(node, text) {
    if (node && node.textContent !== text) {
      node.textContent = text;
    }
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.toast.classList.remove("is-visible");
    }, 2800);
  }

  // =========================================================================
  // STATYSTYKI ZBIORCZE
  // =========================================================================
  function renderGlobalStats() {
    const ratedEpScores = ALL_EPISODES.map((e) => epRatings[e.id]).filter((v) => typeof v === "number");
    const tieredEpCount = ALL_EPISODES.filter((e) => Boolean(epTiers[e.id])).length;
    const allChars = getAllCharacters();
    const ratedCharScores = allChars.map((c) => charRatings[c.id]).filter((v) => typeof v === "number");
    const tieredCharCount = allChars.filter((c) => Boolean(charTiers[c.id])).length;

    setText(el.statEpRated, `${ratedEpScores.length} / ${ALL_EPISODES.length}`);
    setText(
      el.statEpAvg,
      ratedEpScores.length > 0
        ? `Średnia: ${(ratedEpScores.reduce((a, b) => a + b, 0) / ratedEpScores.length).toFixed(2).replace(".", ",")} / 10`
        : "Średnia: —"
    );
    setText(el.statEpTiered, `${tieredEpCount} / ${ALL_EPISODES.length}`);
    setText(el.statCharRated, `${ratedCharScores.length} / ${allChars.length}`);
    setText(
      el.statCharAvg,
      ratedCharScores.length > 0
        ? `Średnia: ${(ratedCharScores.reduce((a, b) => a + b, 0) / ratedCharScores.length).toFixed(2).replace(".", ",")} / 10`
        : "Średnia: —"
    );
    setText(el.statCharTiered, `${tieredCharCount} / ${allChars.length}`);
  }

  // =========================================================================
  // VIEW 1: OCENY ODCINKÓW (1–10)
  // =========================================================================
  function renderSeasonAverages() {
    el.seasonAvgGrid.innerHTML = "";
    const frag = document.createDocumentFragment();

    SEASONS.forEach((season) => {
      const seasonEps = ALL_EPISODES.filter((e) => e.seasonId === season.id);
      const scores = seasonEps.map((e) => epRatings[e.id]).filter((v) => typeof v === "number");
      const avgText =
        scores.length > 0
          ? `${(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1).replace(".", ",")}/10`
          : "—";

      const card = document.createElement("div");
      card.className = "season-avg-card";
      card.innerHTML = `
        <img src="assets/img/s${season.id}.jpg" alt="${season.roman}" class="season-avg-poster" width="42" height="60" loading="lazy" decoding="async">
        <div class="season-avg-body">
          <div class="season-avg-head">
            <span class="season-avg-name">${season.roman}</span>
            <span class="season-avg-score">${avgText}</span>
          </div>
          <span class="season-avg-sub">Oceniono ${scores.length} / ${seasonEps.length} odc.</span>
        </div>
      `;
      frag.appendChild(card);
    });

    el.seasonAvgGrid.appendChild(frag);
  }

  function createScoreStrip(currentScore, onSelect, extraClass) {
    const strip = document.createElement("div");
    strip.className = extraClass || "score-strip";
    strip.setAttribute("role", "group");
    strip.setAttribute("aria-label", "Ocena od 1 do 10");

    for (let v = 1; v <= 10; v += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "score-btn";
      if (typeof currentScore === "number") {
        if (v < currentScore) btn.classList.add("is-filled");
        if (v === currentScore) {
          btn.classList.add("is-selected");
          if (v >= 9) btn.classList.add("is-peak");
          else if (v <= 4) btn.classList.add("is-low");
        }
      }
      btn.textContent = String(v);
      btn.title = currentScore === v ? `Kliknij, aby usunąć ocenę ${v}/10` : `Oceń na ${v}/10`;
      btn.addEventListener("click", () => onSelect(v));
      strip.appendChild(btn);
    }

    return strip;
  }

  function setEpisodeRating(epId, score) {
    if (epRatings[epId] === score) {
      delete epRatings[epId];
    } else {
      epRatings[epId] = score;
    }
    saveJson(STORAGE_KEYS.epRatings, epRatings);
    renderGlobalStats();
    renderSeasonAverages();
    renderEpisodeRatings();
    if (activeView === "tierlist") renderTierList();
  }

  function renderEpisodeRatings() {
    let list = ALL_EPISODES.slice();

    if (epSeasonFilter !== "all") {
      const sid = parseInt(epSeasonFilter, 10);
      list = list.filter((e) => e.seasonId === sid);
    }

    if (epSearchQuery) {
      const q = epSearchQuery.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.recap.toLowerCase().includes(q) ||
          e.code.toLowerCase().includes(q) ||
          e.shortCode.toLowerCase().includes(q) ||
          `#${e.overall}`.includes(q)
      );
    }

    if (epSort === "unrated") {
      list = list.filter((e) => typeof epRatings[e.id] !== "number");
    } else if (epSort === "score-desc") {
      list.sort((a, b) => (epRatings[b.id] || 0) - (epRatings[a.id] || 0) || a.overall - b.overall);
    } else if (epSort === "score-asc") {
      list.sort((a, b) => (epRatings[a.id] || 99) - (epRatings[b.id] || 99) || a.overall - b.overall);
    }

    el.episodeRatingList.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "rating-empty";
      empty.textContent = "Brak odcinków spełniających wybrane filtry.";
      el.episodeRatingList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((ep) => {
      const row = document.createElement("div");
      row.className = "rating-row";

      const thumbWrap = document.createElement("div");
      thumbWrap.className = "ep-thumb-wrap";
      thumbWrap.innerHTML = `<img src="${ep.thumb}" alt="${ep.shortCode}" class="ep-thumb" width="92" height="52" loading="lazy" decoding="async">`;

      const info = document.createElement("div");
      info.className = "rating-info";
      info.innerHTML = `
        <div class="rating-meta">
          <span class="rating-code">${ep.shortCode}</span>
          <span>#${ep.overall}</span>
          <span>&middot;</span>
          <span>${ep.dur}</span>
        </div>
        <div class="rating-title" title="${ep.title}">${ep.title}</div>
        <div class="rating-recap">${ep.recap}</div>
      `;

      const scoreStrip = createScoreStrip(epRatings[ep.id], (val) => setEpisodeRating(ep.id, val));

      row.appendChild(thumbWrap);
      row.appendChild(info);
      row.appendChild(scoreStrip);
      frag.appendChild(row);
    });

    el.episodeRatingList.appendChild(frag);
  }

  // =========================================================================
  // VIEW 2: TIER LISTA ODCINKÓW (DRAG & DROP + KLIK/TAP)
  // =========================================================================
  function moveEpisodeToTier(epId, tierKey) {
    if (!EP_MAP.has(epId)) return;
    if (!tierKey) {
      delete epTiers[epId];
    } else {
      epTiers[epId] = tierKey;
    }
    selectedTierEpId = null;
    saveJson(STORAGE_KEYS.epTiers, epTiers);
    renderGlobalStats();
    renderTierList();
    renderEpisodeRatings();
  }

  function updateTierSelectionBar() {
    if (!selectedTierEpId || !EP_MAP.has(selectedTierEpId)) {
      el.tierSelectionBar.hidden = true;
      return;
    }
    const ep = EP_MAP.get(selectedTierEpId);
    el.tierSelTitle.textContent = `${ep.shortCode} — ${ep.title}`;
    if (el.tierSelRecap) el.tierSelRecap.textContent = ep.recap;
    el.tierSelectionBar.hidden = false;
  }

  function createTierTile(ep) {
    const tile = document.createElement("button");
    tile.type = "button";
    const isSel = selectedTierEpId === ep.id;
    tile.className = `tier-tile${isSel ? " is-selected" : ""}`;
    tile.draggable = true;
    tile.dataset.epId = ep.id;

    const score = epRatings[ep.id];
    tile.title = `${ep.shortCode} — ${ep.title}${typeof score === "number" ? ` (${score}/10)` : ""}\n${ep.recap}`;
    tile.innerHTML = `
      <img src="${ep.thumb}" alt="${ep.shortCode}" width="110" height="62" loading="lazy" decoding="async">
      ${typeof score === "number" ? `<span class="tier-tile-score">${score}</span>` : ""}
      <span class="tier-tile-code">${ep.shortCode}</span>
    `;

    tile.addEventListener("click", (evt) => {
      evt.stopPropagation();
      selectedTierEpId = selectedTierEpId === ep.id ? null : ep.id;
      renderTierList();
    });

    tile.addEventListener("dragstart", (evt) => {
      draggedEpId = ep.id;
      tile.classList.add("is-dragging");
      if (evt.dataTransfer) {
        evt.dataTransfer.effectAllowed = "move";
        evt.dataTransfer.setData("text/plain", ep.id);
      }
    });

    tile.addEventListener("dragend", () => {
      draggedEpId = null;
      tile.classList.remove("is-dragging");
      document.querySelectorAll(".is-drag-over").forEach((n) => n.classList.remove("is-drag-over"));
    });

    return tile;
  }

  function bindDropTarget(node, targetTier) {
    node.addEventListener("dragover", (evt) => {
      evt.preventDefault();
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
      node.classList.add("is-drag-over");
    });

    node.addEventListener("dragleave", (evt) => {
      if (!node.contains(evt.relatedTarget)) {
        node.classList.remove("is-drag-over");
      }
    });

    node.addEventListener("drop", (evt) => {
      evt.preventDefault();
      node.classList.remove("is-drag-over");
      const epId = draggedEpId || (evt.dataTransfer && evt.dataTransfer.getData("text/plain"));
      if (epId) {
        moveEpisodeToTier(epId, targetTier);
      }
    });

    // Kliknięcie pustego wiersza, gdy kafelek jest wybrany, od razu go tam przenosi
    node.addEventListener("click", () => {
      if (selectedTierEpId) {
        moveEpisodeToTier(selectedTierEpId, targetTier);
      }
    });
  }

  function renderTierList() {
    updateTierSelectionBar();
    el.tierBoard.innerHTML = "";
    const boardFrag = document.createDocumentFragment();

    TIERS.forEach((tier) => {
      const row = document.createElement("div");
      row.className = "tier-row";
      row.dataset.tier = tier.key;

      const labelCol = document.createElement("div");
      labelCol.className = "tier-label-col";
      labelCol.title = `Kliknij, aby przenieść wybrany odcinek do Tieru ${tier.key}`;
      labelCol.innerHTML = `
        <span class="tier-letter">${tier.key}</span>
        <span class="tier-sublabel">${tier.label}</span>
      `;
      labelCol.addEventListener("click", () => {
        if (selectedTierEpId) moveEpisodeToTier(selectedTierEpId, tier.key);
      });

      const dropzone = document.createElement("div");
      dropzone.className = "tier-dropzone";
      dropzone.dataset.tier = tier.key;
      bindDropTarget(dropzone, tier.key);

      const tierEps = ALL_EPISODES.filter((e) => epTiers[e.id] === tier.key);
      if (tierEps.length === 0) {
        const hint = document.createElement("span");
        hint.className = "tier-empty-hint";
        hint.textContent = "Upuść tutaj odcinek lub kliknij wybrany kafelek";
        dropzone.appendChild(hint);
      } else {
        tierEps.forEach((ep) => dropzone.appendChild(createTierTile(ep)));
      }

      row.appendChild(labelCol);
      row.appendChild(dropzone);
      boardFrag.appendChild(row);
    });

    el.tierBoard.appendChild(boardFrag);

    // Pula nieprzypisanych odcinków
    let unranked = ALL_EPISODES.filter((e) => !epTiers[e.id]);
    const totalUnranked = unranked.length;
    if (poolSeasonFilter !== "all") {
      const sid = parseInt(poolSeasonFilter, 10);
      unranked = unranked.filter((e) => e.seasonId === sid);
    }

    setText(el.poolCount, `${unranked.length} z ${totalUnranked} nieprzypisanych`);
    el.tierPool.innerHTML = "";

    if (unranked.length === 0) {
      const empty = document.createElement("span");
      empty.className = "tier-empty-hint";
      empty.textContent = totalUnranked === 0 ? "Wszystkie 85 odcinków znajduje się w Tier Liście!" : "Brak nieprzypisanych odcinków w tym sezonie.";
      el.tierPool.appendChild(empty);
    } else {
      const poolFrag = document.createDocumentFragment();
      unranked.forEach((ep) => poolFrag.appendChild(createTierTile(ep)));
      el.tierPool.appendChild(poolFrag);
    }
  }

  function autofillTiersFromRatings() {
    let added = 0;
    ALL_EPISODES.forEach((ep) => {
      const s = epRatings[ep.id];
      if (typeof s !== "number") return;
      if (s >= 9) epTiers[ep.id] = "S";
      else if (s === 8) epTiers[ep.id] = "A";
      else if (s >= 6) epTiers[ep.id] = "B";
      else if (s >= 4) epTiers[ep.id] = "C";
      else epTiers[ep.id] = "D";
      added += 1;
    });

    if (added === 0) {
      showToast("Najpierw oceń przynajmniej jeden odcinek w zakładce „Oceny Odcinków”.");
      return;
    }

    saveJson(STORAGE_KEYS.epTiers, epTiers);
    renderGlobalStats();
    renderEpisodeRatings();
    renderTierList();
    showToast(`Uzupełniono Tier Listę na podstawie ${added} ocenionych odcinków.`);
  }

  function clearAllTiers() {
    if (Object.keys(epTiers).length === 0) return;
    epTiers = {};
    selectedTierEpId = null;
    saveJson(STORAGE_KEYS.epTiers, epTiers);
    renderGlobalStats();
    renderEpisodeRatings();
    renderTierList();
    showToast("Wyczyszczono Tier Listę odcinków.");
  }

  // =========================================================================
  // VIEW 3: OCENY POSTACI (TYLKO 1–10 + PLACEHOLDERY NA ZDJĘCIA)
  // =========================================================================
  function setCharacterRating(charId, score) {
    if (charRatings[charId] === score) {
      delete charRatings[charId];
    } else {
      charRatings[charId] = score;
    }
    saveJson(STORAGE_KEYS.charRatings, charRatings);
    renderGlobalStats();
    renderCharacters();
    if (activeView === "char-tierlist") renderCharTierList();
  }

  function removeCustomCharacter(charId) {
    customChars = (Array.isArray(customChars) ? customChars : []).filter((c) => c.id !== charId);
    delete charRatings[charId];
    delete charTiers[charId];
    if (selectedTierCharId === charId) selectedTierCharId = null;
    saveJson(STORAGE_KEYS.customChars, customChars);
    saveJson(STORAGE_KEYS.charRatings, charRatings);
    saveJson(STORAGE_KEYS.charTiers, charTiers);
    renderGlobalStats();
    renderCharacters();
    renderCharTierList();
    showToast("Usunięto własną postać.");
  }

  function renderCharacters() {
    let list = getAllCharacters();

    if (charGroupFilter !== "all") {
      list = list.filter((c) => c.group === charGroupFilter);
    }

    if (charSearchQuery) {
      const q = charSearchQuery.toLowerCase();
      list = list.filter(
        (c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)
      );
    }

    if (charSort === "score-desc") {
      list.sort((a, b) => (charRatings[b.id] || 0) - (charRatings[a.id] || 0) || a.name.localeCompare(b.name, "pl"));
    } else if (charSort === "score-asc") {
      list.sort((a, b) => (charRatings[a.id] || 99) - (charRatings[b.id] || 99) || a.name.localeCompare(b.name, "pl"));
    } else if (charSort === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name, "pl"));
    }

    el.charactersGrid.innerHTML = "";
    const frag = document.createDocumentFragment();

    list.forEach((ch) => {
      const score = charRatings[ch.id];

      const card = document.createElement("article");
      card.className = "char-card";

      // Stylowy placeholder monogramu (gotowy na assets/img/chars/<id>.jpg)
      const avatar = document.createElement("div");
      avatar.className = "char-avatar";
      avatar.style.setProperty("--char-accent", ch.accent || "#877ce8");
      avatar.title = `Placeholder zdjęcia (docelowo: assets/img/chars/${ch.id}.jpg)`;
      avatar.innerHTML = `
        <span class="char-monogram">${ch.initials}</span>
        <span class="char-avatar-slot-tag">PORTRET</span>
      `;

      if (CHARACTER_IMAGES_ENABLED && !ch.custom) {
        avatar.title = ch.name;
        const img = document.createElement("img");
        img.className = "char-avatar-img";
        img.src = `assets/img/chars/${ch.id}.jpg`;
        img.alt = ch.name;
        img.width = 78;
        img.height = 78;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => img.remove());
        avatar.appendChild(img);
      }

      const body = document.createElement("div");
      body.className = "char-body";

      const head = document.createElement("div");
      head.className = "char-head";

      const nameGroup = document.createElement("div");
      nameGroup.className = "char-name-group";
      const nameEl = document.createElement("div");
      nameEl.className = "char-name";
      nameEl.textContent = ch.name;
      const roleEl = document.createElement("div");
      roleEl.className = "char-role";
      roleEl.textContent = ch.role;
      nameGroup.appendChild(nameEl);
      nameGroup.appendChild(roleEl);

      const rightHead = document.createElement("div");
      rightHead.className = "char-right-head";

      const scorePill = document.createElement("span");
      scorePill.className = `char-score-pill${typeof score === "number" ? " has-score" : ""}`;
      scorePill.textContent = typeof score === "number" ? `${score}/10` : "—";
      rightHead.appendChild(scorePill);

      if (ch.custom) {
        const rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "char-remove-btn";
        rmBtn.textContent = "×";
        rmBtn.title = "Usuń własną postać";
        rmBtn.addEventListener("click", () => removeCustomCharacter(ch.id));
        rightHead.appendChild(rmBtn);
      }

      head.appendChild(nameGroup);
      head.appendChild(rightHead);

      const controls = document.createElement("div");
      controls.className = "char-controls";
      const scoreStrip = createScoreStrip(score, (val) => setCharacterRating(ch.id, val), "char-score-strip");
      controls.appendChild(scoreStrip);

      body.appendChild(head);
      body.appendChild(controls);

      card.appendChild(avatar);
      card.appendChild(body);
      frag.appendChild(card);
    });

    el.charactersGrid.appendChild(frag);
  }

  // =========================================================================
  // VIEW 4: TIER LISTA POSTACI (S / A / B / C / D — DRAG & DROP + KLIK/TAP)
  // =========================================================================
  function getCharacterById(charId) {
    return getAllCharacters().find((c) => c.id === charId) || null;
  }

  function moveCharacterToTier(charId, tierKey) {
    if (!getCharacterById(charId)) return;
    if (!tierKey) {
      delete charTiers[charId];
    } else {
      charTiers[charId] = tierKey;
    }
    selectedTierCharId = null;
    saveJson(STORAGE_KEYS.charTiers, charTiers);
    renderGlobalStats();
    renderCharTierList();
  }

  function updateCharTierSelectionBar() {
    const ch = selectedTierCharId ? getCharacterById(selectedTierCharId) : null;
    if (!ch) {
      el.charTierSelectionBar.hidden = true;
      return;
    }
    el.charTierSelTitle.textContent = `${ch.name} (${ch.role})`;
    el.charTierSelectionBar.hidden = false;
  }

  function createCharTierTile(ch) {
    const tile = document.createElement("button");
    tile.type = "button";
    const isSel = selectedTierCharId === ch.id;
    tile.className = `char-tier-tile${isSel ? " is-selected" : ""}`;
    tile.style.setProperty("--char-accent", ch.accent || "#877ce8");
    tile.draggable = true;
    tile.dataset.charId = ch.id;

    const score = charRatings[ch.id];
    const shortName = getCharShortName(ch.name);
    tile.title = `${ch.name} — ${ch.role}${typeof score === "number" ? ` (Ocena: ${score}/10)` : ""}`;
    tile.innerHTML = `
      <span class="char-tier-tile-monogram">${ch.initials}</span>
      ${typeof score === "number" ? `<span class="tier-tile-score">${score}</span>` : ""}
      <span class="char-tier-tile-name">${shortName}</span>
    `;

    if (CHARACTER_IMAGES_ENABLED && !ch.custom) {
      const img = document.createElement("img");
      img.src = `assets/img/chars/${ch.id}.jpg`;
      img.alt = ch.name;
      img.width = 82;
      img.height = 86;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => img.remove());
      tile.insertBefore(img, tile.firstChild);
    }

    tile.addEventListener("click", (evt) => {
      evt.stopPropagation();
      selectedTierCharId = selectedTierCharId === ch.id ? null : ch.id;
      renderCharTierList();
    });

    tile.addEventListener("dragstart", (evt) => {
      draggedCharId = ch.id;
      tile.classList.add("is-dragging");
      if (evt.dataTransfer) {
        evt.dataTransfer.effectAllowed = "move";
        evt.dataTransfer.setData("text/plain", ch.id);
      }
    });

    tile.addEventListener("dragend", () => {
      draggedCharId = null;
      tile.classList.remove("is-dragging");
      document.querySelectorAll(".is-drag-over").forEach((n) => n.classList.remove("is-drag-over"));
    });

    return tile;
  }

  function bindCharDropTarget(node, targetTier) {
    node.addEventListener("dragover", (evt) => {
      evt.preventDefault();
      if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
      node.classList.add("is-drag-over");
    });

    node.addEventListener("dragleave", (evt) => {
      if (!node.contains(evt.relatedTarget)) {
        node.classList.remove("is-drag-over");
      }
    });

    node.addEventListener("drop", (evt) => {
      evt.preventDefault();
      node.classList.remove("is-drag-over");
      const charId = draggedCharId || (evt.dataTransfer && evt.dataTransfer.getData("text/plain"));
      if (charId) {
        moveCharacterToTier(charId, targetTier);
      }
    });

    node.addEventListener("click", () => {
      if (selectedTierCharId) {
        moveCharacterToTier(selectedTierCharId, targetTier);
      }
    });
  }

  function renderCharTierList() {
    updateCharTierSelectionBar();
    const allChars = getAllCharacters();
    el.charTierBoard.innerHTML = "";
    const boardFrag = document.createDocumentFragment();

    TIERS.forEach((tier) => {
      const row = document.createElement("div");
      row.className = "tier-row";
      row.dataset.tier = tier.key;

      const labelCol = document.createElement("div");
      labelCol.className = "tier-label-col";
      labelCol.title = `Kliknij, aby przenieść wybraną postać do Tieru ${tier.key}`;
      labelCol.innerHTML = `
        <span class="tier-letter">${tier.key}</span>
        <span class="tier-sublabel">${tier.label}</span>
      `;
      labelCol.addEventListener("click", () => {
        if (selectedTierCharId) moveCharacterToTier(selectedTierCharId, tier.key);
      });

      const dropzone = document.createElement("div");
      dropzone.className = "tier-dropzone";
      dropzone.dataset.charTier = tier.key;
      bindCharDropTarget(dropzone, tier.key);

      const tierChars = allChars.filter((c) => charTiers[c.id] === tier.key);
      if (tierChars.length === 0) {
        const hint = document.createElement("span");
        hint.className = "tier-empty-hint";
        hint.textContent = "Upuść tutaj postać lub kliknij wybraną kartę";
        dropzone.appendChild(hint);
      } else {
        tierChars.forEach((ch) => dropzone.appendChild(createCharTierTile(ch)));
      }

      row.appendChild(labelCol);
      row.appendChild(dropzone);
      boardFrag.appendChild(row);
    });

    el.charTierBoard.appendChild(boardFrag);

    let unranked = allChars.filter((c) => !charTiers[c.id]);
    const totalUnranked = unranked.length;
    if (charPoolFilter !== "all") {
      unranked = unranked.filter((c) => c.group === charPoolFilter);
    }

    setText(el.charPoolCount, `${unranked.length} z ${totalUnranked} nieprzypisanych`);
    el.charTierPool.innerHTML = "";

    if (unranked.length === 0) {
      const empty = document.createElement("span");
      empty.className = "tier-empty-hint";
      empty.textContent =
        totalUnranked === 0
          ? "Wszystkie postacie znajdują się w Tier Liście!"
          : "Brak nieprzypisanych postaci w tej kategorii.";
      el.charTierPool.appendChild(empty);
    } else {
      const poolFrag = document.createDocumentFragment();
      unranked.forEach((ch) => poolFrag.appendChild(createCharTierTile(ch)));
      el.charTierPool.appendChild(poolFrag);
    }
  }

  function autofillCharTiersFromRatings() {
    const allChars = getAllCharacters();
    let added = 0;
    allChars.forEach((ch) => {
      const s = charRatings[ch.id];
      if (typeof s !== "number") return;
      if (s >= 9) charTiers[ch.id] = "S";
      else if (s === 8) charTiers[ch.id] = "A";
      else if (s >= 6) charTiers[ch.id] = "B";
      else if (s >= 4) charTiers[ch.id] = "C";
      else charTiers[ch.id] = "D";
      added += 1;
    });

    if (added === 0) {
      showToast("Najpierw oceń przynajmniej jedną postać w zakładce „Oceny Postaci”.");
      return;
    }

    saveJson(STORAGE_KEYS.charTiers, charTiers);
    renderGlobalStats();
    renderCharTierList();
    showToast(`Uzupełniono Tier Listę postaci na podstawie ${added} ocen.`);
  }

  function clearAllCharTiers() {
    if (Object.keys(charTiers).length === 0) return;
    charTiers = {};
    selectedTierCharId = null;
    saveJson(STORAGE_KEYS.charTiers, charTiers);
    renderGlobalStats();
    renderCharTierList();
    showToast("Wyczyszczono Tier Listę postaci.");
  }

  function makeInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.trim().slice(0, 2).toUpperCase() || "RZ";
  }

  function getCharShortName(name) {
    const trimmed = name.trim();
    if (trimmed === "Natsuki Subaru") return "Subaru";
    if (trimmed === "Old Man Rom") return "Rom";
    if (trimmed === "Kenichi & Naoko Natsuki") return "Rodzice";
    return trimmed.split(/\s+/)[0] || trimmed;
  }

  // =========================================================================
  // EKSPORT TIER LISTY DO OBRAZKA PNG (ODCINKI I POSTACIE)
  // =========================================================================
  let isExportingPng = false;
  const TIER_PNG_COLORS = {
    S: { bg: "#877ce8", ink: "#060609" },
    A: { bg: "#f7f8fc", ink: "#060609" },
    B: { bg: "#a8b4d8", ink: "#060609" },
    C: { bg: "#6f768c", ink: "#f7f8fc" },
    D: { bg: "#e0243c", ink: "#f7f8fc" }
  };

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, alignTop) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const srcRatio = iw / ih;
    const dstRatio = dw / dh;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (srcRatio > dstRatio) {
      sw = ih * dstRatio;
      sx = (iw - sw) / 2;
    } else {
      sh = iw / dstRatio;
      sy = alignTop ? 0 : (ih - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  async function exportTierListAsPng(mode) {
    if (isExportingPng) return;
    const isChars = mode === "characters";
    const allItems = isChars ? getAllCharacters() : ALL_EPISODES;
    const tierMap = isChars ? charTiers : epTiers;
    const ratingMap = isChars ? charRatings : epRatings;

    const rowsData = TIERS.map((t) => ({
      tier: t,
      items: allItems.filter((item) => tierMap[item.id] === t.key)
    }));

    const totalPlaced = rowsData.reduce((sum, r) => sum + r.items.length, 0);
    if (totalPlaced === 0) {
      showToast(
        isChars
          ? "Dodaj najpierw przynajmniej jedną postać do Tier Listy, aby zapisać PNG."
          : "Dodaj najpierw przynajmniej jeden odcinek do Tier Listy, aby zapisać PNG."
      );
      return;
    }

    isExportingPng = true;
    showToast("Generowanie obrazka PNG...");

    try {
      // Parametry układu płótna (1280px szerokości — ostre na Discordzie i Messengerze)
      const W = 1280;
      const PAD = 32;
      const HEADER_H = 84;
      const FOOTER_H = 38;
      const LABEL_W = 104;
      const BOARD_W = W - PAD * 2;
      const ZONE_W = BOARD_W - LABEL_W;
      const CELL_PAD = 12;
      const GAP = 10;
      const TILE_W = isChars ? 88 : 124;
      const TILE_H = isChars ? 92 : 70;
      const COLS = Math.max(1, Math.floor((ZONE_W - CELL_PAD * 2 + GAP) / (TILE_W + GAP)));
      const MIN_ROW_H = TILE_H + CELL_PAD * 2;

      rowsData.forEach((r) => {
        const lines = Math.max(1, Math.ceil(r.items.length / COLS));
        r.height = Math.max(MIN_ROW_H, lines * TILE_H + (lines - 1) * GAP + CELL_PAD * 2);
      });

      const boardH = rowsData.reduce((sum, r) => sum + r.height, 0);
      const H = PAD + HEADER_H + boardH + FOOTER_H + PAD;

      // Załaduj logo oraz wszystkie potrzebne miniatury równolegle
      const logoPromise = loadImageSafe("assets/img/logo-list.png");
      const imgCache = new Map();
      const imgLoads = [];
      rowsData.forEach((r) => {
        r.items.forEach((item) => {
          const src = isChars
            ? CHARACTER_IMAGES_ENABLED && !item.custom
              ? `assets/img/chars/${item.id}.jpg`
              : null
            : item.thumb;
          if (src && !imgCache.has(src)) {
            imgCache.set(src, null);
            imgLoads.push(
              loadImageSafe(src).then((loaded) => {
                imgCache.set(src, loaded);
              })
            );
          }
        });
      });

      const [logoImg] = await Promise.all([logoPromise, ...imgLoads]);

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        showToast("Nie udało się utworzyć płótna Canvas.");
        return;
      }

      // Tło obsydianowe z subtelnym gradientem Re:Zero
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, "#0b0c14");
      bgGrad.addColorStop(1, "#06060a");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Górna cienka linia ametystowa
      ctx.fillStyle = "#877ce8";
      ctx.fillRect(0, 0, W, 3);

      // Nagłówek: logo po lewej, tytuł i statystyka po prawej
      if (logoImg) {
        const logoH = 42;
        const logoW = Math.round(logoH * (logoImg.naturalWidth / logoImg.naturalHeight));
        ctx.drawImage(logoImg, PAD, PAD + 14, logoW, logoH);
      } else {
        ctx.fillStyle = "#f7f8fc";
        ctx.font = '700 32px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Re:LIST", PAD, PAD + 44);
      }

      ctx.textAlign = "right";
      ctx.fillStyle = "#f7f8fc";
      ctx.font = '700 22px "Inter", "Segoe UI", sans-serif';
      ctx.fillText(isChars ? "TIER LISTA POSTACI RE:ZERO" : "TIER LISTA ODCINKÓW RE:ZERO", W - PAD, PAD + 34);

      ctx.fillStyle = "#9aa0b8";
      ctx.font = '600 12px "JetBrains Mono", Consolas, monospace';
      const dateStr = new Date().toLocaleDateString("pl-PL");
      ctx.fillText(
        `${totalPlaced} / ${allItems.length} ${isChars ? "POSTACI" : "ODCINKÓW"}  ·  ${dateStr}`,
        W - PAD,
        PAD + 56
      );
      ctx.textAlign = "left";

      // Plansza Tier Listy
      const boardX = PAD;
      let curY = PAD + HEADER_H;

      ctx.fillStyle = "#0a0b11";
      ctx.fillRect(boardX, curY, BOARD_W, boardH);

      rowsData.forEach((r, rowIdx) => {
        const palette = TIER_PNG_COLORS[r.tier.key] || { bg: "#877ce8", ink: "#060609" };

        // Kolumna litery Tieru
        ctx.fillStyle = palette.bg;
        ctx.fillRect(boardX, curY, LABEL_W, r.height);

        ctx.fillStyle = palette.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = '700 38px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(r.tier.key, boardX + LABEL_W / 2, curY + r.height / 2 - 8);

        ctx.font = '700 10px "JetBrains Mono", Consolas, monospace';
        ctx.fillText(r.tier.label.toUpperCase(), boardX + LABEL_W / 2, curY + r.height / 2 + 19);

        // Strefa kafelków
        const zoneX = boardX + LABEL_W;
        if (r.items.length === 0) {
          ctx.fillStyle = "#4c5166";
          ctx.textAlign = "left";
          ctx.font = '500 13px "JetBrains Mono", Consolas, monospace';
          ctx.fillText("—", zoneX + CELL_PAD + 4, curY + r.height / 2);
        } else {
          r.items.forEach((item, idx) => {
            const col = idx % COLS;
            const line = Math.floor(idx / COLS);
            const tx = zoneX + CELL_PAD + col * (TILE_W + GAP);
            const ty = curY + CELL_PAD + line * (TILE_H + GAP);

            ctx.save();
            ctx.beginPath();
            ctx.rect(tx, ty, TILE_W, TILE_H);
            ctx.clip();

            // Tło kafelka
            ctx.fillStyle = "#121320";
            ctx.fillRect(tx, ty, TILE_W, TILE_H);

            const src = isChars
              ? CHARACTER_IMAGES_ENABLED && !item.custom
                ? `assets/img/chars/${item.id}.jpg`
                : null
              : item.thumb;
            const img = src ? imgCache.get(src) : null;

            if (img) {
              drawCoverImage(ctx, img, tx, ty, TILE_W, TILE_H, isChars);
            } else if (isChars) {
              ctx.fillStyle = "#f7f8fc";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.font = '700 24px "Cormorant Garamond", Georgia, serif';
              ctx.fillText(item.initials || "RZ", tx + TILE_W / 2, ty + TILE_H / 2 - 7);
            }

            // Dolny pasek z podpisem
            const scrimH = 22;
            const scrim = ctx.createLinearGradient(tx, ty + TILE_H - scrimH - 6, tx, ty + TILE_H);
            scrim.addColorStop(0, "rgba(6, 6, 9, 0)");
            scrim.addColorStop(1, "rgba(6, 6, 9, 0.92)");
            ctx.fillStyle = scrim;
            ctx.fillRect(tx, ty + TILE_H - scrimH - 6, TILE_W, scrimH + 6);

            ctx.fillStyle = "#f7f8fc";
            ctx.textBaseline = "bottom";
            if (isChars) {
              ctx.textAlign = "center";
              ctx.font = '600 11px "Inter", "Segoe UI", sans-serif';
              ctx.fillText(getCharShortName(item.name), tx + TILE_W / 2, ty + TILE_H - 4, TILE_W - 8);
            } else {
              ctx.textAlign = "left";
              ctx.font = '700 11px "JetBrains Mono", Consolas, monospace';
              ctx.fillText(item.shortCode, tx + 6, ty + TILE_H - 4);
            }

            // Odznaka oceny 1–10 w prawym górnym rogu
            const score = ratingMap[item.id];
            if (typeof score === "number") {
              const scoreStr = String(score);
              const badgeW = scoreStr.length > 1 ? 22 : 17;
              const badgeH = 16;
              const bx = tx + TILE_W - badgeW - 3;
              const by = ty + 3;
              ctx.fillStyle = "rgba(6, 6, 9, 0.88)";
              ctx.fillRect(bx, by, badgeW, badgeH);
              ctx.strokeStyle = "rgba(135, 124, 232, 0.8)";
              ctx.lineWidth = 1;
              ctx.strokeRect(bx + 0.5, by + 0.5, badgeW - 1, badgeH - 1);
              ctx.fillStyle = "#e8e5ff";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.font = '700 10px "JetBrains Mono", Consolas, monospace';
              ctx.fillText(scoreStr, bx + badgeW / 2, by + badgeH / 2 + 0.5);
            }

            ctx.restore();

            // Cienka ramka kafelka
            ctx.strokeStyle = "rgba(247, 248, 252, 0.28)";
            ctx.lineWidth = 1;
            ctx.strokeRect(tx + 0.5, ty + 0.5, TILE_W - 1, TILE_H - 1);
          });
        }

        // Pozioma linia podziału między wierszami
        if (rowIdx < rowsData.length - 1) {
          ctx.fillStyle = "rgba(247, 248, 252, 0.16)";
          ctx.fillRect(boardX, curY + r.height - 1, BOARD_W, 1);
        }

        curY += r.height;
      });

      // Zewnętrzna ramka planszy
      ctx.strokeStyle = "rgba(247, 248, 252, 0.34)";
      ctx.lineWidth = 1;
      ctx.strokeRect(boardX + 0.5, PAD + HEADER_H + 0.5, BOARD_W - 1, boardH - 1);

      // Stopka
      ctx.textAlign = "right";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#6c7288";
      ctx.font = '600 11px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("Re:LIST · niekapi.github.io/Re-list", W - PAD, H - PAD + 4);

      // Zapis PNG (bezpieczny try/catch dla ograniczeń CORS na lokalnym file://)
      try {
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = isChars ? "rezero-tierlista-postacie.png" : "rezero-tierlista-odcinki.png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast(`Pobrano obrazek: ${a.download}`);
      } catch (_) {
        showToast("Przeglądarka blokuje zapis PNG z dysku (file://) — na GitHub Pages pobierze się normalnie!");
      }
    } finally {
      isExportingPng = false;
    }
  }

  // =========================================================================
  // EKSPORT / IMPORT JSON
  // =========================================================================
  function exportRankingsJson() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      epRatings,
      epTiers,
      charRatings,
      charTiers,
      customChars
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rezero-rankingi.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Wyeksportowano rankingi do pliku rezero-rankingi.json.");
  }

  function importRankingsJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        if (data.epRatings && typeof data.epRatings === "object") epRatings = data.epRatings;
        if (data.epTiers && typeof data.epTiers === "object") epTiers = data.epTiers;
        if (data.charRatings && typeof data.charRatings === "object") charRatings = data.charRatings;
        if (data.charTiers && typeof data.charTiers === "object") charTiers = data.charTiers;
        if (Array.isArray(data.customChars)) customChars = data.customChars;

        saveJson(STORAGE_KEYS.epRatings, epRatings);
        saveJson(STORAGE_KEYS.epTiers, epTiers);
        saveJson(STORAGE_KEYS.charRatings, charRatings);
        saveJson(STORAGE_KEYS.charTiers, charTiers);
        saveJson(STORAGE_KEYS.customChars, customChars);

        renderAll();
        showToast("Wczytano zapisane rankingi z pliku JSON!");
      } catch (_) {
        showToast("Nieprawidłowy plik JSON.");
      }
    };
    reader.readAsText(file);
  }

  // =========================================================================
  // NAWIGACJA ZAKŁADEK I WSPÓLNE KOMPONENTY (MENU, WIDEO, AUDIO)
  // =========================================================================
  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      const isMatch = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      const isMatch = panel.id === `view-${viewName}`;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });
    if (viewName === "tierlist") renderTierList();
    if (viewName === "char-tierlist") renderCharTierList();
  }

  function renderAll() {
    renderGlobalStats();
    renderSeasonAverages();
    renderEpisodeRatings();
    renderTierList();
    renderCharacters();
    renderCharTierList();
  }

  // =========================================================================
  // EFEKT PRZEJŚCIA MIĘDZY STRONAMI (Re:LIST <-> Re:COUNTER)
  // =========================================================================
  let isPageTransitioning = false;

  function saveAudioHandoff() {
    if (!el.bgAudio) return;
    try {
      if (Number.isFinite(el.bgAudio.currentTime) && el.bgAudio.currentTime > 0.5) {
        localStorage.setItem(STORAGE_KEYS.audioTime, el.bgAudio.currentTime.toFixed(2));
        localStorage.setItem(STORAGE_KEYS.audioTs, String(Date.now()));
      }
    } catch (_) {
      // ignoruj
    }
  }

  function initPageTransition() {
    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const clearOverlay = () => {
      isPageTransitioning = false;
      overlay.classList.remove("is-leaving", "is-entering");
      if (el.bgAudio && el.audioVolume) {
        const v = parseInt(el.audioVolume.value, 10);
        el.bgAudio.volume = (Number.isNaN(v) ? 35 : v) / 100;
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        overlay.classList.remove("is-entering");
      }, 90);
    });

    window.addEventListener("pageshow", (evt) => {
      if (evt.persisted) clearOverlay();
    });
    window.addEventListener("pagehide", saveAudioHandoff);
  }

  function navigateWithTransition(href, labelText) {
    if (!href || isPageTransitioning) return;
    saveAudioHandoff();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = document.getElementById("page-transition");
    if (!overlay || prefersReduced) {
      window.location.href = href;
      return;
    }

    isPageTransitioning = true;
    const labelEl = document.getElementById("page-transition-label");
    if (labelEl && labelText) labelEl.textContent = labelText;

    if (el.bgAudio && !el.bgAudio.paused) {
      el.bgAudio.volume = el.bgAudio.volume * 0.45;
    }

    overlay.classList.remove("is-entering");
    overlay.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = href;
    }, 560);
  }

  function initSideDrawer() {
    const trigger = document.getElementById("nav-trigger");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const linkMain = document.getElementById("nav-link-main");
    const linkRankings = document.getElementById("nav-link-rankings");
    const linkQuiz = document.getElementById("nav-link-quiz");
    const linkCut = document.getElementById("nav-link-cut");
    const linkIf = document.getElementById("nav-link-if");
    const linkDle = document.getElementById("nav-link-dle");

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
      if (linkDle && SITE_LINKS.dle) linkDle.href = SITE_LINKS.dle;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf, linkDle].forEach((link) => {
      if (!link) return;
      link.addEventListener("click", (evt) => {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey || evt.button !== 0) return;
        evt.preventDefault();
        setOpen(false);
        if (link.classList.contains("is-current")) return;
        navigateWithTransition(link.href, link.dataset.transitionLabel || "COUNTER");
      });
    });

    trigger.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
  }

  function initBackgroundVideo() {
    const bgVideo = document.getElementById("bg-video");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!bgVideo || prefersReducedMotion) return;

    bgVideo.muted = true;
    bgVideo.addEventListener("playing", () => document.body.classList.add("has-bg-video"));
    bgVideo.addEventListener("error", () => document.body.classList.remove("has-bg-video"));

    function syncVideoPlayback() {
      if (!document.hidden) {
        const p = bgVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => document.body.classList.remove("has-bg-video"));
        }
      } else {
        bgVideo.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoPlayback);
    syncVideoPlayback();
  }

  function initAudioPlayer() {
    if (!el.audioBar || PLAYLIST.length === 0) return;

    const audio = el.bgAudio || new Audio();
    audio.preload = "metadata";

    let trackIndex = 0;
    let userPaused = false;
    let unlockArmed = false;
    let isScrubbing = false;
    let scrubRatio = 0;
    let pendingSeekRatio = null;
    let pendingResumeSec = null;

    try {
      const savedIdx = parseInt(localStorage.getItem(STORAGE_KEYS.audioTrack), 10);
      if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < PLAYLIST.length) {
        trackIndex = savedIdx;
      }
      const savedVol = parseInt(localStorage.getItem(STORAGE_KEYS.audioVol), 10);
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 100) {
        el.audioVolume.value = String(savedVol);
      }
      userPaused = localStorage.getItem(STORAGE_KEYS.audioPaused) === "1";

      const savedTs = parseInt(localStorage.getItem(STORAGE_KEYS.audioTs), 10);
      const savedTime = parseFloat(localStorage.getItem(STORAGE_KEYS.audioTime));
      if (!Number.isNaN(savedTs) && Date.now() - savedTs < 10000 && Number.isFinite(savedTime) && savedTime > 0.5) {
        pendingResumeSec = savedTime;
      }
      localStorage.removeItem(STORAGE_KEYS.audioTs);
    } catch (_) {
      // ignoruj
    }

    function encodeAssetPath(path) {
      return path.split("/").map(encodeURIComponent).join("/");
    }

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const total = Math.floor(sec);
      const m = Math.floor(total / 60);
      const s = total % 60;
      return `${m}:${String(s).padStart(2, "0")}`;
    }

    const initVol = parseInt(el.audioVolume.value, 10);
    audio.volume = (Number.isNaN(initVol) ? 35 : initVol) / 100;
    audio.autoplay = !userPaused;
    audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);

    function applyProgressVisual(ratio, active) {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (el.audioProgressFill) {
        el.audioProgressFill.classList.toggle("is-active", active);
        el.audioProgressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (el.audioProgressThumb) {
        el.audioProgressThumb.classList.toggle("is-visible", active);
        el.audioProgressThumb.style.left = `${(clamped * 100).toFixed(2)}%`;
      }
      if (el.audioProgressTrack) {
        el.audioProgressTrack.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    }

    function updateAudioProgress() {
      if (!el.audioProgressFill || isScrubbing) return;
      const dur = audio.duration;
      const ratio = Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      const active = !audio.paused || ratio > 0;
      applyProgressVisual(ratio, active);
    }

    function getRatioFromPointer(evt) {
      if (!el.audioProgressTrack) return 0;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    }

    function updateScrubTooltip(clientX, ratio) {
      if (!el.audioProgressTrack || !el.audioProgressTooltip) return;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const x = Math.min(Math.max(clientX - rect.left, 44), Math.max(44, rect.width - 44));
      el.audioProgressTooltip.style.left = `${x.toFixed(1)}px`;
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioProgressTooltip.textContent = `${formatAudioTime(ratio * dur)} / ${formatAudioTime(dur)}`;
        el.audioProgressTooltip.classList.add("has-time");
      } else {
        el.audioProgressTooltip.classList.remove("has-time");
      }
    }

    function seekToRatio(ratio) {
      const clamped = Math.min(1, Math.max(0, ratio));
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        audio.currentTime = Math.min(Math.max(0, clamped * dur), Math.max(0, dur - 0.1));
        pendingSeekRatio = null;
        applyProgressVisual(clamped, true);
      } else {
        pendingSeekRatio = clamped;
        applyProgressVisual(clamped, true);
      }
    }

    function updateAudioUI() {
      const track = PLAYLIST[trackIndex];
      const playing = !audio.paused && !audio.ended;
      el.audioBar.classList.toggle("is-playing", playing);
      el.audioBar.classList.toggle("is-armed", unlockArmed && !playing && !userPaused);
      setText(el.audioTrackName, track.title);
      setText(el.audioTrackIdx, `${trackIndex + 1}/${PLAYLIST.length}`);
      el.audioTrackBtn.title = playing
        ? `${track.title} (${track.subtitle}) — gra w pętli`
        : unlockArmed && !userPaused
          ? `${track.title} — kliknij dowolne miejsce na stronie lub ▶, aby uruchomić muzykę`
          : `${track.title} (${track.subtitle}) — wstrzymano`;
      updateAudioProgress();
    }

    function loadTrack(index, shouldPlay) {
      trackIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const track = PLAYLIST[trackIndex];
      pendingSeekRatio = null;
      isScrubbing = false;
      if (el.audioProgressTrack) el.audioProgressTrack.classList.remove("is-scrubbing");
      applyProgressVisual(0, false);
      audio.src = encodeAssetPath(track.file);
      try {
        localStorage.setItem(STORAGE_KEYS.audioTrack, String(trackIndex));
      } catch (_) {
        // ignoruj
      }
      updateAudioUI();
      if (shouldPlay) attemptPlay(false);
    }

    function disarmUnlock() {
      if (!unlockArmed) return;
      unlockArmed = false;
      window.removeEventListener("mousedown", handleFirstInteraction, true);
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function handleFirstInteraction(evt) {
      if (el.audioBar.contains(evt.target) || (el.audioProgressTrack && el.audioProgressTrack.contains(evt.target))) {
        return;
      }
      if (!userPaused && audio.paused) attemptPlay(false);
    }

    function armUnlock() {
      if (unlockArmed || userPaused) return;
      unlockArmed = true;
      window.addEventListener("mousedown", handleFirstInteraction, true);
      window.addEventListener("click", handleFirstInteraction, true);
      window.addEventListener("touchend", handleFirstInteraction, true);
      window.addEventListener("keydown", handleFirstInteraction, true);
      updateAudioUI();
    }

    function attemptPlay(isAutoAttempt) {
      if (!audio.src) audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(
          () => {
            disarmUnlock();
            updateAudioUI();
          },
          () => {
            if (isAutoAttempt) armUnlock();
            else updateAudioUI();
          }
        );
      } else {
        disarmUnlock();
        updateAudioUI();
      }
    }

    function togglePlay() {
      disarmUnlock();
      if (audio.paused) {
        userPaused = false;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
        } catch (_) {
          // ignoruj
        }
        attemptPlay(false);
      } else {
        userPaused = true;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "1");
        } catch (_) {
          // ignoruj
        }
        audio.pause();
        updateAudioUI();
      }
    }

    function playNextTrack() {
      disarmUnlock();
      userPaused = false;
      try {
        localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
      } catch (_) {
        // ignoruj
      }
      loadTrack(trackIndex + 1, true);
      showToast(`Odtwarzanie: ${PLAYLIST[trackIndex].title} (${trackIndex + 1}/${PLAYLIST.length})`);
    }

    audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("timeupdate", updateAudioProgress);
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeekRatio !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(Math.max(0, pendingSeekRatio * audio.duration), Math.max(0, audio.duration - 0.1));
        pendingSeekRatio = null;
        pendingResumeSec = null;
      } else if (pendingResumeSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(pendingResumeSec, Math.max(0, audio.duration - 0.5));
        pendingResumeSec = null;
      }
      updateAudioProgress();
    });

    if (el.audioProgressTrack) {
      el.audioProgressTrack.addEventListener("pointerdown", (evt) => {
        if (evt.pointerType === "mouse" && evt.button !== 0) return;
        evt.preventDefault();
        isScrubbing = true;
        scrubRatio = getRatioFromPointer(evt);
        el.audioProgressTrack.classList.add("is-scrubbing");
        try {
          el.audioProgressTrack.setPointerCapture(evt.pointerId);
        } catch (_) {
          // ignoruj
        }
        applyProgressVisual(scrubRatio, true);
        updateScrubTooltip(evt.clientX, scrubRatio);
      });

      el.audioProgressTrack.addEventListener("pointermove", (evt) => {
        const ratio = getRatioFromPointer(evt);
        if (isScrubbing) {
          scrubRatio = ratio;
          applyProgressVisual(scrubRatio, true);
          updateScrubTooltip(evt.clientX, scrubRatio);
        } else if (evt.pointerType === "mouse") {
          el.audioProgressTrack.classList.add("is-hovering");
          updateScrubTooltip(evt.clientX, ratio);
        }
      });

      const finishScrub = (evt) => {
        if (!isScrubbing) return;
        isScrubbing = false;
        el.audioProgressTrack.classList.remove("is-scrubbing");
        try {
          if (el.audioProgressTrack.hasPointerCapture(evt.pointerId)) {
            el.audioProgressTrack.releasePointerCapture(evt.pointerId);
          }
        } catch (_) {
          // ignoruj
        }
        seekToRatio(scrubRatio);
        if (!userPaused && audio.paused) {
          attemptPlay(false);
        }
      };

      el.audioProgressTrack.addEventListener("pointerup", finishScrub);
      el.audioProgressTrack.addEventListener("pointercancel", finishScrub);
      el.audioProgressTrack.addEventListener("pointerleave", () => {
        el.audioProgressTrack.classList.remove("is-hovering");
      });

      el.audioProgressTrack.addEventListener("keydown", (evt) => {
        const dur = audio.duration;
        if (!Number.isFinite(dur) || dur <= 0) return;
        if (evt.key === "ArrowRight") {
          evt.preventDefault();
          seekToRatio((audio.currentTime + 5) / dur);
        } else if (evt.key === "ArrowLeft") {
          evt.preventDefault();
          seekToRatio((audio.currentTime - 5) / dur);
        } else if (evt.key === "Home") {
          evt.preventDefault();
          seekToRatio(0);
        } else if (evt.key === "End") {
          evt.preventDefault();
          seekToRatio(1);
        }
      });
    }

    el.audioToggle.addEventListener("click", togglePlay);
    el.audioTrackBtn.addEventListener("click", togglePlay);
    el.audioNext.addEventListener("click", playNextTrack);
    el.audioVolume.addEventListener("input", () => {
      const vol = parseInt(el.audioVolume.value, 10) || 0;
      audio.volume = vol / 100;
      try {
        localStorage.setItem(STORAGE_KEYS.audioVol, String(vol));
      } catch (_) {
        // ignoruj
      }
    });

    updateAudioUI();
    if (!userPaused) attemptPlay(true);
  }

  // =========================================================================
  // PODPIĘCIE ZDARZEŃ I INICJALIZACJA
  // =========================================================================
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  el.btnExportJson.addEventListener("click", exportRankingsJson);
  el.inputImportJson.addEventListener("change", (evt) => {
    const file = evt.target.files && evt.target.files[0];
    importRankingsJson(file);
    evt.target.value = "";
  });

  // Filtry ocen odcinków
  el.epSeasonFilter.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      epSeasonFilter = btn.dataset.season;
      el.epSeasonFilter.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderEpisodeRatings();
    });
  });

  el.epSearch.addEventListener("input", () => {
    epSearchQuery = el.epSearch.value.trim();
    renderEpisodeRatings();
  });

  el.epSort.addEventListener("change", () => {
    epSort = el.epSort.value;
    renderEpisodeRatings();
  });

  // Kontrolki Tier Listy Odcinków
  el.btnExportEpPng.addEventListener("click", () => exportTierListAsPng("episodes"));
  el.btnAutofillTiers.addEventListener("click", autofillTiersFromRatings);
  el.btnClearTiers.addEventListener("click", clearAllTiers);
  el.btnCancelTierSel.addEventListener("click", () => {
    selectedTierEpId = null;
    renderTierList();
  });

  el.tierSelectionBar.querySelectorAll("[data-assign-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (selectedTierEpId) {
        moveEpisodeToTier(selectedTierEpId, btn.dataset.assignTier);
      }
    });
  });

  el.poolSeasonFilter.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      poolSeasonFilter = btn.dataset.poolSeason;
      el.poolSeasonFilter.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTierList();
    });
  });

  bindDropTarget(el.tierPool, "");

  // Kontrolki Postaci
  el.charFilter.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      charGroupFilter = btn.dataset.charFilter;
      el.charFilter.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCharacters();
    });
  });

  el.charSearch.addEventListener("input", () => {
    charSearchQuery = el.charSearch.value.trim();
    renderCharacters();
  });

  el.charSort.addEventListener("change", () => {
    charSort = el.charSort.value;
    renderCharacters();
  });

  el.btnToggleAddChar.addEventListener("click", () => {
    el.addCharForm.hidden = !el.addCharForm.hidden;
    if (!el.addCharForm.hidden) el.newCharName.focus();
  });

  el.btnCancelAddChar.addEventListener("click", () => {
    el.addCharForm.hidden = true;
    el.addCharForm.reset();
  });

  el.addCharForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const name = el.newCharName.value.trim();
    const role = el.newCharRole.value.trim() || "Własna postać";
    if (!name) return;

    const id = `custom_${Date.now()}`;
    const newChar = {
      id,
      name,
      initials: makeInitials(name),
      role,
      group: "other",
      accent: "#877ce8",
      custom: true
    };
    customChars = Array.isArray(customChars) ? [...customChars, newChar] : [newChar];
    saveJson(STORAGE_KEYS.customChars, customChars);
    el.addCharForm.reset();
    el.addCharForm.hidden = true;
    renderGlobalStats();
    renderCharacters();
    renderCharTierList();
    showToast(`Dodano postać: ${name}`);
  });

  // Kontrolki Tier Listy Postaci
  el.btnExportCharPng.addEventListener("click", () => exportTierListAsPng("characters"));
  el.btnAutofillCharTiers.addEventListener("click", autofillCharTiersFromRatings);
  el.btnClearCharTiers.addEventListener("click", clearAllCharTiers);
  el.btnCancelCharTierSel.addEventListener("click", () => {
    selectedTierCharId = null;
    renderCharTierList();
  });

  el.charTierSelectionBar.querySelectorAll("[data-assign-char-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (selectedTierCharId) {
        moveCharacterToTier(selectedTierCharId, btn.dataset.assignCharTier);
      }
    });
  });

  el.charPoolFilter.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      charPoolFilter = btn.dataset.charPoolFilter;
      el.charPoolFilter.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCharTierList();
    });
  });

  bindCharDropTarget(el.charTierPool, "");

  initPageTransition();
  initSideDrawer();
  initBackgroundVideo();
  initAudioPlayer();
  renderAll();
})();
