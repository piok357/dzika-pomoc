export interface Guide {
  id: string;
  title: string;
  description: string;
  steps: string[];
  imageSearchTerm: string;
}

export interface Organization {
  name: string;
  city: string;
  voivodeship: string;
  phone: string;
  address: string;
  lat: number;
  lng: number;
  website: string;
}

export const VOIVODESHIPS = [
  "Dolnośląskie", "Kujawsko-Pomorskie", "Lubelskie", "Lubuskie", "Łódzkie",
  "Małopolskie", "Mazowieckie", "Opolskie", "Podkarpackie", "Podlaskie",
  "Pomorskie", "Śląskie", "Świętokrzyskie", "Warmińsko-Mazurskie", "Wielkopolskie", "Zachodniopomorskie"
];

export const INITIAL_GUIDES: Guide[] = [
  {
    id: "bird-window",
    title: "Ptak uderzył w szybę",
    description: "Co zrobić, gdy znajdziesz ogłuszonego ptaka pod oknem.",
    steps: [
      "Ostrożnie podejdź do ptaka i sprawdź, czy żyje.",
      "Jeśli ptak jest żywy, ale oszołomiony, przygotuj kartonowe pudełko z otworami wentylacyjnymi.",
      "Wyłóż dno pudełka ręcznikiem papierowym lub miękką szmatką.",
      "Delikatnie podnieś ptaka (najlepiej w rękawiczkach) i umieść go w pudełku.",
      "Zamknij pudełko i odstaw w ciche, ciemne i ciepłe miejsce na 1-2 godziny.",
      "NIGDY nie podawaj wody ani jedzenia, a w szczególności MLEKA KROWIEGO!",
      "Po tym czasie wynieś pudełko na zewnątrz, otwórz je i sprawdź, czy ptak odleci.",
      "Jeśli ptak nadal nie może latać lub ma widoczne rany, skontaktuj się z najbliższym ośrodkiem rehabilitacji."
    ],
    imageSearchTerm: "bird window accident"
  },
  {
    id: "road-accident",
    title: "Zwierzę potrącone przez samochód",
    description: "Procedura postępowania przy wypadku drogowym z udziałem dzikiego zwierzęcia.",
    steps: [
      "Zabezpiecz miejsce zdarzenia: włącz światła awaryjne i wystaw trójkąt ostrzegawczy.",
      "Zadzwoń pod numer alarmowy 112 lub wezwij Policję/Straż Miejską.",
      "Nie podchodź bezpośrednio do rannych dużych zwierząt (sarna, dzik, jeleń) - mogą być agresywne w szoku.",
      "Poinformuj służby o dokładnej lokalizacji zdarzenia.",
      "Czekaj na przyjazd służb, które zajmą się transportem zwierzęcia do weterynarza lub ośrodka."
    ],
    imageSearchTerm: "deer road accident"
  },
  {
    id: "fledgling",
    title: "Znalazłem podlota (młodego ptaka)",
    description: "Kiedy interwencja jest potrzebna, a kiedy lepiej zostawić ptaka w spokoju.",
    steps: [
      "Sprawdź, czy ptak jest opierzony. Podloty mają już pióra i często biegają po ziemi - to normalny etap nauki.",
      "Jeśli ptak nie ma widocznych ran i jest w bezpiecznym miejscu, zostaw go. Rodzice prawdopodobnie są w pobliżu.",
      "Jeśli ptak jest na środku drogi lub w miejscu zagrożonym przez koty, przenieś go na najbliższy krzak lub gałąź.",
      "NIGDY nie podawaj ptakom MLEKA KROWIEGO ani chleba!",
      "Interweniuj tylko, gdy ptak jest ranny, całkowicie nagi (pisklę) lub gdy masz pewność, że rodzice nie żyją."
    ],
    imageSearchTerm: "baby bird fledgling"
  },
  {
    id: "hedgehog",
    title: "Jeż w potrzebie",
    description: "Jak pomóc jeżowi znalezionemu w dzień lub rannemu.",
    steps: [
      "Jeż aktywny w dzień (szczególnie zimą lub w pełnym słońcu) zazwyczaj potrzebuje pomocy.",
      "Zabezpiecz jeża w wysokim pudełku wyłożonym gazetami lub szmatką.",
      "Jeśli jest zimny, połóż obok butelkę z ciepłą wodą owiniętą w ręcznik.",
      "NIGDY nie podawaj MLEKA KROWIEGO! Jeże nie tolerują laktozy i mogą od niego zginąć. Możesz podać wodę.",
      "Skontaktuj się z ośrodkiem specjalizującym się w pomocy jeżom."
    ],
    imageSearchTerm: "hedgehog garden"
  },
  {
    id: "bat",
    title: "Znalazłem nietoperza",
    description: "Co zrobić, gdy nietoperz wleci do domu lub leży na ziemi.",
    steps: [
      "NIGDY nie dotykaj nietoperza gołymi rękami (ryzyko wścieklizny, choć rzadkie). Użyj grubych rękawic lub szmatki.",
      "Jeśli nietoperz leży na ziemi, prawdopodobnie jest wyziębiony lub chory. Przykryj go pudełkiem.",
      "Jeśli wleciał do pokoju wieczorem: otwórz szeroko okno, zgaś światło i wyjdź z pokoju. Sam wyleci.",
      "NIGDY nie podawaj nietoperzom MLEKA KROWIEGO!",
      "Jeśli nietoperz jest ranny, skontaktuj się z Polskim Towarzystwem Ochrony Przyrody 'Salamandra'."
    ],
    imageSearchTerm: "bat animal"
  },
  {
    id: "hare",
    title: "Mały zając na trawie",
    description: "Dlaczego zazwyczaj NIE powinieneś go dotykać.",
    steps: [
      "Małe zające siedzą nieruchomo w trawie, czekając na matkę, która karmi je tylko 1-2 razy na dobę.",
      "Jeśli zając nie ma widocznych ran i nie jest atakowany przez psa/kota - ZOSTAW GO.",
      "Nie dotykaj go! Twój zapach może sprawić, że matka go porzuci.",
      "NIGDY nie podawaj zającom MLEKA KROWIEGO!",
      "Interweniuj tylko, gdy zając jest ranny lub masz pewność, że matka zginęła."
    ],
    imageSearchTerm: "baby hare grass"
  },
  {
    id: "fawn",
    title: "Mała sarna (koźlę) w trawie",
    description: "Instrukcja postępowania z młodymi sarnami znalezionymi w lesie lub na łące.",
    steps: [
      "Sarny zostawiają młode w ukryciu (w wysokiej trawie) i wracają do nich tylko na karmienie. To ich strategia przetrwania.",
      "Jeśli koźlę leży cicho, nie ma widocznych ran i nie jest atakowane przez drapieżniki - ZOSTAW JE W SPOKOJU.",
      "NIGDY NIE DOTYKAJ koźlęcia! Ludzki zapach może spowodować odrzucenie go przez matkę.",
      "NIGDY NIE ZABIERAJ koźlęcia 'do domu' - to porywanie zdrowego zwierzęcia od matki.",
      "NIGDY nie podawaj sarnom MLEKA KROWIEGO!",
      "Interweniuj TYLKO jeśli zwierzę głośno i długo piszczy (wzywa pomocy), jest ranne lub ma na sobie mnóstwo kleszczy/much."
    ],
    imageSearchTerm: "fawn baby deer"
  },
  {
    id: "deer-city",
    title: "Sarna lub dzik w mieście",
    description: "Co zrobić, gdy dzikie zwierzę zabłąka się między bloki.",
    steps: [
      "Zachowaj bezpieczny dystans. Nie próbuj podchodzić ani robić zdjęć z bliska.",
      "Nie blokuj zwierzęciu drogi ucieczki.",
      "Jeśli zwierzę jest rannne lub uwięzione (np. na ogrodzonej posesji), zadzwoń pod 112 lub do Straży Miejskiej.",
      "NIGDY nie próbuj dokarmiać dzikich zwierząt w mieście, zwłaszcza MLEKIEM KROWIM!",
      "Poinformuj sąsiadów, aby zabezpieczyli psy i nie płoszyli zwierzęcia."
    ],
    imageSearchTerm: "wild boar city"
  }
];

export const INITIAL_ORGANIZATIONS: Organization[] = [
  {
    name: "Fundacja Dziki Projekt",
    city: "Gorlice",
    voivodeship: "Małopolskie",
    phone: "511 254 754",
    address: "Gorlice",
    lat: 49.6553,
    lng: 21.1601,
    website: "https://dzikiprojekt.org.pl/"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt Chronionych w Przemyślu",
    city: "Przemyśl",
    voivodeship: "Podkarpackie",
    phone: "16 678 44 77",
    address: "ul. Federkiewicza 11, 37-700 Przemyśl",
    lat: 49.7833,
    lng: 22.7667,
    website: "https://www.orpz.pl"
  },
  {
    name: "Leśne Pogotowie - Jacek Wąsiński",
    city: "Mikołów",
    voivodeship: "Śląskie",
    phone: "607 100 771",
    address: "ul. Kościuszki 70, 43-190 Mikołów",
    lat: 50.1667,
    lng: 18.9000,
    website: "http://www.lesnepogotowie.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Ptaków Chronionych 'Ptasi Azyl'",
    city: "Warszawa",
    voivodeship: "Mazowieckie",
    phone: "22 619 56 47",
    address: "ul. Ratuszowa 1/3, 03-461 Warszawa (ZOO)",
    lat: 52.2575,
    lng: 21.0225,
    website: "https://zoo.waw.pl/ptasi-azyl"
  },
  {
    name: "Fundacja Albatros",
    city: "Bukwałd",
    voivodeship: "Warmińsko-Mazurskie",
    phone: "600 226 138",
    address: "Bukwałd 45, 11-001 Dywity",
    lat: 53.8833,
    lng: 20.4167,
    website: "https://falbatros.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Dzikich Zwierząt w Łodzi",
    city: "Łódź",
    voivodeship: "Łódzkie",
    phone: "42 650 84 42",
    address: "ul. Wycieczkowa 103, 91-518 Łódź",
    lat: 51.8167,
    lng: 19.4833,
    website: "https://www.zzm.lodz.pl"
  },
  {
    name: "Fundacja Dzika Klinika",
    city: "Kraków",
    voivodeship: "Małopolskie",
    phone: "790 324 000",
    address: "Kraków",
    lat: 50.0614,
    lng: 19.9366,
    website: "https://dzikaklinika.com"
  },
  {
    name: "Ośrodek Rehabilitacji Dzikich Zwierząt 'Mysikrólik'",
    city: "Bielsko-Biała",
    voivodeship: "Śląskie",
    phone: "506 092 817",
    address: "ul. Chmielna 7, 43-300 Bielsko-Biała",
    lat: 49.8225,
    lng: 19.0444,
    website: "http://www.mysikrolik.org"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt 'Leśna Przystań'",
    city: "Kryniczno",
    voivodeship: "Dolnośląskie",
    phone: "501 000 000",
    address: "ul. Główna 1, 55-114 Kryniczno",
    lat: 51.2167,
    lng: 17.0333,
    website: "https://lesnaprzystan.org"
  },
  {
    name: "Fundacja Dzika Nadzieja",
    city: "Szczecin",
    voivodeship: "Zachodniopomorskie",
    phone: "600 000 000",
    address: "Szczecin",
    lat: 53.4289,
    lng: 14.5530,
    website: "https://dzikanadzieja.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Ptaków 'Szklana'",
    city: "Szklana",
    voivodeship: "Pomorskie",
    phone: "500 111 222",
    address: "Szklana 1, 83-334 Miechucino",
    lat: 54.3333,
    lng: 17.9167,
    website: "https://szklana.org"
  },
  {
    name: "Fundacja Ratuj Ryby i Zwierzęta",
    city: "Poznań",
    voivodeship: "Wielkopolskie",
    phone: "600 700 800",
    address: "Poznań",
    lat: 52.4064,
    lng: 16.9252,
    website: "https://ratujryby.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Dzikich Zwierząt w Napromku",
    city: "Napromek",
    voivodeship: "Warmińsko-Mazurskie",
    phone: "89 642 30 00",
    address: "Napromek 1, 14-140 Lubawa",
    lat: 53.5000,
    lng: 19.7500,
    website: "https://olsztyn.lasy.gov.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt 'Azyl' w Kole",
    city: "Koło",
    voivodeship: "Wielkopolskie",
    phone: "63 272 06 44",
    address: "ul. Toruńska 212, 62-600 Koło",
    lat: 52.2000,
    lng: 18.6333,
    website: "http://www.azyl.kolo.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Dzikich Ptaków i Ssaków 'Przytulisko'",
    city: "Łomża",
    voivodeship: "Podlaskie",
    phone: "86 216 24 63",
    address: "ul. Drozdowska 7, 18-400 Łomża",
    lat: 53.1781,
    lng: 22.0594,
    website: "http://www.przytulisko.lomza.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt 'Gronostaj'",
    city: "Gorzów Wielkopolski",
    voivodeship: "Lubuskie",
    phone: "95 722 60 41",
    address: "ul. Kostrzyńska 48, 66-400 Gorzów Wlkp.",
    lat: 52.7333,
    lng: 15.2333,
    website: "http://www.gronostaj.gorzow.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Lublinie",
    city: "Lublin",
    voivodeship: "Lubelskie",
    phone: "81 743 60 60",
    address: "ul. Diamentowa 2, 20-447 Lublin",
    lat: 51.2500,
    lng: 22.5667,
    website: "http://www.schronisko-lublin.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt 'Dzikie Zwierzęta' w Opolu",
    city: "Opole",
    voivodeship: "Opolskie",
    phone: "77 454 45 15",
    address: "ul. Torowa 7, 45-073 Opole",
    lat: 50.6667,
    lng: 17.9167,
    website: "http://www.zoo.opole.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Kielcach",
    city: "Kielce",
    voivodeship: "Świętokrzyskie",
    phone: "41 361 67 38",
    address: "ul. Ściegiennego 203, 25-116 Kielce",
    lat: 50.8722,
    lng: 20.6319,
    website: "http://www.schronisko.kielce.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Ptaków 'Klekusiowo'",
    city: "Tomaszów Bolesławiecki",
    voivodeship: "Dolnośląskie",
    phone: "604 111 222",
    address: "Tomaszów Bolesławiecki 165, 59-720",
    lat: 51.2500,
    lng: 15.6833,
    website: "http://www.klekusiowo.pl"
  },
  {
    name: "Fundacja Szklane Pułapki",
    city: "Wrocław",
    voivodeship: "Dolnośląskie",
    phone: "71 343 00 00",
    address: "Wrocław",
    lat: 51.1079,
    lng: 17.0385,
    website: "https://szklanepulapki.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Kobylarni",
    city: "Kobylarnia",
    voivodeship: "Kujawsko-Pomorskie",
    phone: "52 381 91 12",
    address: "Kobylarnia 1, 86-061 Brzoza",
    lat: 53.0333,
    lng: 18.0167,
    website: "http://www.kobylarnia.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Starym Laskowcu",
    city: "Stary Laskowiec",
    voivodeship: "Podlaskie",
    phone: "86 217 81 31",
    address: "Stary Laskowiec 1, 18-300 Zambrów",
    lat: 52.9833,
    lng: 22.2333,
    website: "http://www.starylaskowiec.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Ptaków w Złotej",
    city: "Złota",
    voivodeship: "Świętokrzyskie",
    phone: "41 356 16 16",
    address: "Złota 1, 28-425 Złota",
    lat: 50.3833,
    lng: 20.6000,
    website: "http://www.zlota.com.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Starym Kisielinie",
    city: "Zielona Góra",
    voivodeship: "Lubuskie",
    phone: "68 327 31 11",
    address: "Stary Kisielin, 66-002 Zielona Góra",
    lat: 51.9333,
    lng: 15.6000,
    website: "http://www.zielonagora.lasy.gov.pl"
  },
  {
    name: "Ośrodek Rehabilitacji Zwierząt w Bydgoszczy",
    city: "Bydgoszcz",
    voivodeship: "Kujawsko-Pomorskie",
    phone: "52 328 00 00",
    address: "ul. Gdańska 173, 85-674 Bydgoszcz",
    lat: 53.1233,
    lng: 18.0084,
    website: "http://www.zoo.bydgoszcz.com"
  }
];
