import type { StudyTopic } from '../types/talga';

export const HISTORY_EXPANSION_TOPICS: StudyTopic[] = [
  {
    id: 'hist-ancient-civilizations',
    subjectId: 'history',
    title: {
      en: 'Ancient Civilizations: Mesopotamia, Egypt, Phoenicia & Greece',
      ka: 'ძველი ცივილიზაციები: შუამდინარეთი, ეგვიპტე, ფინიკია და საბერძნეთი',
    },
    subtitle: {
      en: 'River-valley states, writing systems, law codes, and the Classical Greek Polis',
      ka: 'სამდინარო სახელმწიფოები, დამწერლობა, კანონთა კრებულები და კლასიკური ბერძნული პოლისი',
    },
    eraOrDomain: {
      en: '3500 BCE – 404 BCE',
      ka: 'ძვ. წ. 3500 – ძვ. წ. 404 წწ.',
    },
    readingMinutes: 14,
    overview: {
      en: 'The earliest urban civilizations emerged along fertile river valleys (Tigris–Euphrates and the Nile), inventing cuneiform, hieroglyphs, monumental architecture, and codified law. Along the Mediterranean, Phoenician navigators spread the phonetic alphabet while Greek city-states forged democracy, philosophy, and resistance against Achaemenid Persia.',
      ka: 'უძველესი ცივილიზაციები დიდ სამდინარო აუზებში (ტიგროს-ევფრატი და ნილოსი) ჩამოყალიბდა და შექმნა ლურსმული დამწერლობა, იეროგლიფები, მონუმენტური არქიტექტურა და დაწერილი კანონები. ხმელთაშუა ზღვაზე ფინიკიელებმა გაავრცელეს ანბანი, ხოლო ბერძნულმა პოლისებმა საფუძველი ჩაუყარეს დემოკრატიასა და ფილოსოფიას.',
    },
    keyConcepts: [
      {
        term: { en: 'Sumer & Code of Hammurabi', ka: 'შუმერი და ხამურაბის კანონები' },
        detail: {
          en: 'Sumerian city-states (Ur, Uruk) invented cuneiform writing (~3200 BCE) and the Epic of Gilgamesh; Babylonian king Hammurabi (~1750 BCE) inscribed 282 laws ("an eye for an eye") on a basalt stele.',
          ka: 'შუმერულმა ქალაქ-სახელმწიფოებმა (ური, ურუქი) შექმნეს ლურსმული დამწერლობა და „გილგამეშის ეპოსი“; ბაბილონის მეფე ხამურაბიმ (ძვ. წ. XVIII ს.) კი 282 კანონი ბაზალტის სტელაზე ამოკვეთა.',
        },
      },
      {
        term: { en: 'Pharaonic Egypt & Treaty of Kadesh', ka: 'ძველი ეგვიპტე და კადეშის ზავი' },
        detail: {
          en: 'Unified under Narmer/Menes (~3100 BCE), Egypt progressed through the Old (Giza Pyramids), Middle, and New Kingdoms; Ramesses II and Hittite king Hattusili III signed the first preserved international peace treaty (1259 BCE).',
          ka: 'მენესის (ნარმერის) მიერ გაერთიანებულმა ეგვიპტემ გაიარა ძველი (გიზას პირამიდები), შუა და ახალი სამეფოები; რამსეს II-მ და ხეთების მეფემ 1259 წელს მსოფლიოში უძველესი წერილობითი სამშვიდობო ხელშეკრულება დადეს.',
        },
      },
      {
        term: { en: 'Phoenician Alphabet & Greek Polis', ka: 'ფინიკიური ანბანი და ბერძნული პოლისი' },
        detail: {
          en: 'Phoenicians (Tyre, Sidon, Byblos, Carthage) pioneered a 22-consonant alphabet; Greeks added vowels and developed rival civic models in democratic Athens and oligarchic-military Sparta.',
          ka: 'ფინიკიელებმა (ტიროსი, სიდონი, ბიბლოსი) შექმნეს 22-თანხმოვნიანი ანბანი; ბერძნებმა დაამატეს ხმოვნები და ჩამოაყალიბეს დემოკრატიული ათენისა და სამხედრო-ოლიგარქიული სპარტის პოლისები.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Mesopotamian Succession & Assyria',
          ka: 'შუამდინარეთის იმპერიები: აქადი, ბაბილონი და ასურეთი',
        },
        body: {
          en: 'Sargon of Akkad built the first territorial empire (~2334 BCE). Later, the Neo-Assyrian Empire (Tiglath-Pileser III, Ashurbanipal, Library of Nineveh) dominated the Near East before falling in 612 BCE to a Median–Babylonian alliance; Nebuchadnezzar II then raised Babylon’s Ishtar Gate.',
          ka: 'სარგონ აქადელმა შექმნა პირველი დიდი იმპერია (ძვ. წ. XXIV ს.). მოგვიანებით ასურეთმა (ასურბანიფალის ნინევიის ბიბლიოთეკა) დაიპყრო ახლო აღმოსავლეთი, ხოლო ძვ. წ. 612 წელს მიდია-ბაბილონის კოალიციამ გაანადგურა; ნაბუქოდონოსორ II-მ ააგო ბაბილონის იშთარის კარიბჭე.',
        },
        highlight: 'Urartu & Diaokhi / Kolkha synchronisms (9th–8th c. BCE)',
      },
      {
        heading: {
          en: 'Egyptian Chronology & Amarna Reform',
          ka: 'ეგვიპტის სამი სამეფო და ეხნატონის რეფორმა',
        },
        body: {
          en: 'Old Kingdom (c. 2686–2181 BCE): Step Pyramid of Djoser, Great Pyramids of Khufu, Khafre, and Menkaure. Middle Kingdom: irrigation of Faiyum. New Kingdom (1550–1077 BCE): Hatshepsut’s trade, Thutmose III’s expansion, Akhenaten’s Aten monotheism, and Tutankhamun’s restoration.',
          ka: 'ძველი სამეფო (ძვ. წ. XXVII–XXII სს.): ჯოსერის, ხეოფსისა და ხეფრენის პირამიდები. ახალი სამეფო: დედოფალ ხატშეფსუტის ვაჭრობა, თუტმოს III-ის ლაშქრობები, ამენჰოტეპ IV-ის (ეხნატონი) ატონის კულტი და ტუტანხამონის რესტავრაცია.',
        },
      },
      {
        heading: {
          en: 'Athenian Democracy: Solon, Cleisthenes & Pericles',
          ka: 'ათენის დემოკრატია: სოლონი, კლისთენე და პერიკლე',
        },
        body: {
          en: 'Solon (594 BCE) abolished debt-slavery (seisachtheia); Cleisthenes (508 BCE) reorganized Attica into 10 territorial phylai and introduced ostracism; under Pericles (5th c. BCE), Athens reached its Golden Age—building the Parthenon, paying citizens for jury/Ecclesia service, and hosting Sophocles and Socrates.',
          ka: 'სოლონმა (ძვ. წ. 594) გააუქმა სავალო მონობა; კლისთენემ (ძვ. წ. 508) დაყო ატიკა 10 ტერიტორიულ ფილედ და შემოიღო ოსტრაკიზმი; პერიკლეს „ოქროს ხანაში“ კი აიგო პართენონი და დამკვიდრდა სრული მოქალაქეობრივი თანასწორობა სახალხო კრებაზე (ეკლესია).',
        },
      },
      {
        heading: {
          en: 'Greco-Persian Wars & Peloponnesian Conflict',
          ka: 'ბერძენ-სპარსელთა ომები და პელოპონესის ომი',
        },
        body: {
          en: 'After Athens supported the Ionian Revolt, Darius I was defeated at Marathon (490 BCE). Xerxes I’s invasion met Leonidas at Thermopylae and Themistocles’ fleet at Salamis (480 BCE), followed by Plataea (479 BCE). Rivalry between the Delian League (Athens) and Peloponnesian League (Sparta) erupted in 431–404 BCE.',
          ka: 'იონიის აჯანყების შემდეგ ათენელებმა მარათონთან (ძვ. წ. 490) დაამარცხეს დარიოს I. ქსერქსეს ლაშქრობას მოჰყვა ლეონიდასის გმირობა თერმოპილესთან, თემისტოკლეს გამარჯვება სალამინთან (480) და პლატეა (479). შემდგომ ათენსა და სპარტას შორის პელოპონესის ომი (431–404) დაიწყო.',
        },
        highlight: 'Marathon 490 · Thermopylae/Salamis 480 · Plataea 479 BCE',
      },
    ],
    naecFocus: {
      en: 'NAEC History frequently tests chronological ordering across Ancient Near Eastern empires (Hammurabi, Ramesses II, Ashurbanipal), early Georgian state references in Urartian inscriptions (Diaokhi & Kolkha), and Athenian vs. Spartan civic institutions.',
      ka: 'NAEC-ის ტესტებში ხშირად მოდის ხამურაბის, კადეშის ზავის, ურარტუელთა ლაშქრობების (დიაოხი და კოლხა), სოლონ-კლისთენეს რეფორმებისა და ბერძენ-სპარსელთა ბრძოლების ქრონოლოგია.',
    },
    timeline: [
      {
        id: 'anc-1',
        year: { en: 'c. 3200 – 3100 BCE', ka: 'ძვ. წ. დაახლ. 3200–3100 წწ.' },
        title: { en: 'Cuneiform & Unification of Egypt', ka: 'ლურსმული დამწერლობა და ეგვიპტის გაერთიანება' },
        summary: {
          en: 'Sumerian scribes in Uruk develop cuneiform clay tablets while King Narmer (Menes) unites Upper and Lower Egypt into the First Dynasty.',
          ka: 'შუმერში იქმნება ლურსმული დამწერლობა, ხოლო მეფე ნარმერი (მენესი) აერთიანებს ზემო და ქვემო ეგვიპტეს.',
        },
        keyFigures: { en: 'Sumerian priests, King Narmer / Menes', ka: 'შუმერი ქურუმები, ფარაონი მენესი' },
        significance: {
          en: 'Marks the transition from prehistory to documented state records, taxation, and monumental architecture.',
          ka: 'აღნიშნავს კაცობრიობის გადასვლას წერილობით ისტორიასა და ცენტრალიზებულ სახელმწიფოებრიობაზე.',
        },
      },
      {
        id: 'anc-2',
        year: { en: 'c. 1750 BCE', ka: 'ძვ. წ. დაახლ. 1750 წ.' },
        title: { en: 'Code of Hammurabi in Babylon', ka: 'ხამურაბის კანონთა კრებული ბაბილონში' },
        summary: {
          en: 'Babylonian monarch Hammurabi promulgates 282 written laws regulating property, trade, family, and stratified justice.',
          ka: 'ბაბილონის მეფე ხამურაბიმ გამოსცა 282 მუხლისგან შემდგარი წერილობითი კანონმდებლობა.',
        },
        keyFigures: { en: 'King Hammurabi of Babylon', ka: 'ბაბილონის მეფე ხამურაბი' },
        significance: {
          en: 'One of humanity’s earliest comprehensive public legal codes.',
          ka: 'მსოფლიო ისტორიაში ერთ-ერთი უძველესი საჯარო და სისტემატიზებული სამართლის ძეგლი.',
        },
      },
      {
        id: 'anc-3',
        year: { en: '1259 BCE', ka: 'ძვ. წ. 1259 წ.' },
        title: { en: 'Egyptian–Hittite Treaty of Kadesh', ka: 'კადეშის სამშვიდობო ხელშეკრულება' },
        summary: {
          en: 'Following the Battle of Kadesh in Syria, Egypt and the Hittite Empire sign a formal bilateral treaty of eternal peace and mutual defense.',
          ka: 'კადეშის ბრძოლის შემდეგ ეგვიპტემ და ხეთების სამეფომ გააფორმეს საერთაშორისო სამშვიდობო ზავი.',
        },
        keyFigures: { en: 'Ramesses II, Hattusili III', ka: 'რამსეს II, ხათუსილი III' },
        significance: {
          en: 'Oldest surviving international diplomatic treaty in world history.',
          ka: 'კაცობრიობის ისტორიაში უძველესი შემორჩენილი საერთაშორისო დიპლომატიური ხელშეკრულება.',
        },
      },
      {
        id: 'anc-4',
        year: { en: '11th – 8th c. BCE', ka: 'ძვ. წ. XI–VIII სს.' },
        title: { en: 'Phoenician Alphabet & Diaokhi–Kolkha Era', ka: 'ფინიკიური ანბანი და დიაოხი-კოლხას ეპოქა' },
        summary: {
          en: 'Phoenician trade spreads alphabetic literacy across the Mediterranean while Urartian royal annals document Georgian proto-states Diaokhi and Kolkha.',
          ka: 'ფინიკიელები ავრცელებენ ანბანურ დამწერლობას, ხოლო ურარტუს მეფეთა წარწერებში იხსენიება ქართული გაერთიანებები — დიაოხი და კოლხა.',
        },
        keyFigures: { en: 'King Utupurshi of Diaokhi, Menua & Argishti I of Urartu', ka: 'დიაოხის მეფე უტუფურში, ურარტუს მეფეები მენუა და არგიშთი I' },
        significance: {
          en: 'Connects Near Eastern literacy revolutions with the earliest written records of Georgian political entities.',
          ka: 'აკავშირებს ხმელთაშუაზღვისპირულ ანბანურ რევოლუციას ქართული სახელმწიფოებრიობის უძველეს წყაროებთან.',
        },
      },
      {
        id: 'anc-5',
        year: { en: '508 BCE', ka: 'ძვ. წ. 508 წ.' },
        title: { en: 'Cleisthenes Establishes Athenian Democracy', ka: 'კლისთენეს რეფორმები და ათენის დემოკრატია' },
        summary: {
          en: 'Replaces clan aristocracies with 10 civic tribes (phylai), expands the Boule of 500, and creates ostracism to prevent tyranny.',
          ka: 'გვაროვნული წყობილების ნაცვლად შეიქმნა 10 ტერიტორიული ფილე, ხუთასთა საბჭო და ტირანიისგან დამცავი ოსტრაკიზმი.',
        },
        keyFigures: { en: 'Cleisthenes, later Pericles', ka: 'კლისთენე, შემდგომ პერიკლე' },
        significance: {
          en: 'Laid the institutional foundation for citizen self-governance.',
          ka: 'საფუძველი ჩაუყარა მოქალაქეთა პირდაპირ მონაწილეობას სახელმწიფოს მართვაში.',
        },
      },
      {
        id: 'anc-6',
        year: { en: '490 – 479 BCE', ka: 'ძვ. წ. 490–479 წწ.' },
        title: { en: 'Greco-Persian Wars (Marathon, Thermopylae, Salamis)', ka: 'ბერძენ-სპარსელთა ომები' },
        summary: {
          en: 'Allied Greek city-states repel two Achaemenid invasions at Marathon (490 BCE), Thermopylae and Salamis (480 BCE), and Plataea (479 BCE).',
          ka: 'ბერძნულმა პოლისებმა მოიგერიეს აქემენიანთა ირანის ორი შემოტევა მარათონთან, თერმოპილესთან, სალამინთან და პლატეასთან.',
        },
        keyFigures: { en: 'Miltiades, Leonidas I, Themistocles, Darius I, Xerxes I', ka: 'მილტიადე, ლეონიდას I, თემისტოკლე, დარიოს I, ქსერქსე I' },
        significance: {
          en: 'Preserved Greek polis autonomy and inaugurated Athens’s 5th-century Golden Age.',
          ka: 'შეინარჩუნა ბერძნული პოლისების დამოუკიდებლობა და საფუძველი დაუდო ათენის კულტურულ აღმავლობას.',
        },
      },
    ],
  },

  {
    id: 'hist-iran-empires',
    subjectId: 'history',
    title: {
      en: 'Achaemenid & Sasanian Iran',
      ka: 'აქემენიანთა და სასანიანთა ირანი',
    },
    subtitle: {
      en: 'From Cyrus and Darius’s Satrapies to Sasanian Zoroastrianism & Caucasian Rivalry',
      ka: 'კიროსისა და დარიოსის სატრაპიებიდან სასანიანთა ზოროასტრიზმამდე და კავკასიურ პოლიტიკამდე',
    },
    eraOrDomain: {
      en: '550 BCE – 651 CE',
      ka: 'ძვ. წ. 550 – ახ. წ. 651 წწ.',
    },
    readingMinutes: 14,
    overview: {
      en: 'Two monumental Iranian dynasties shaped Eurasia and deeply influenced Georgian history. The Achaemenids (550–330 BCE) pioneered multicultural satrapy governance and the Royal Road, bringing eastern Georgia into imperial tribute networks. Centuries later, the Sasanian Empire (224–651 CE) revived centralized Persian rule, championed Zoroastrianism, fought Byzantium for Lazika, and abolished the Iberian monarchy.',
      ka: 'ირანის ორმა უდიდესმა დინასტიამ განსაკუთრებული კვალი დატოვა მსოფლიოსა და საქართველოს ისტორიაში. აქემენიანებმა (ძვ. წ. 550–330) შექმნეს სატრაპიული მმართველობა და „სამეფო გზა“, ხოლო სასანიანებმა (ახ. წ. 224–651) გააძლიერეს ზოროასტრიზმი, იბრძოდნენ ბიზანტიასთან ეგრისისთვის და გააუქმეს ქართლის მეფობა.',
    },
    keyConcepts: [
      {
        term: { en: 'Achaemenid Satrapies & Cyrus Cylinder', ka: 'აქემენიანთა სატრაპიები და კიროსის ცილინდრი' },
        detail: {
          en: 'Cyrus the Great respected local temples and freed exiled peoples in Babylon (539 BCE); Darius I standardized gold Darics, built Persepolis, and divided the empire into 20 satrapies monitored by "King’s Eyes".',
          ka: 'კიროს დიდმა პატივი სცა დაპყრობილთა რელიგიებს (ბაბილონი, 539 წ.); დარიოს I-მა კი მოჭრა ოქროს დარიკი, ააშენა პერსეპოლისი და იმპერია 20 სატრაპიად დაყო.',
        },
      },
      {
        term: { en: 'Sasanian Revival & Zoroastrian Orthodoxy', ka: 'სასანიანთა აღზევება და ზოროასტრიზმი' },
        detail: {
          en: 'Founded by Ardashir I in 224 CE, Sasanian Iran elevated Mazdaism (Ahura Mazda) as state religion under priest Kartir, fighting Rome/Byzantium across Mesopotamia and the Caucasus.',
          ka: '224 წელს არდაშირ I-ის მიერ დაარსებულმა სასანიანთა ირანმა სახელმწიფო რელიგიად აქცია ზოროასტრიზმი (მაზდეანობა) და საუკუნეების განმავლობაში ეცილებოდა რომს/ბიზანტიას კავკასიას.',
        },
      },
      {
        term: { en: 'Iran & Georgia: Gorgasali, Shushanik & Lazika', ka: 'ირანი და საქართველო: გორგასალი, შუშანიკი და ეგრისი' },
        detail: {
          en: 'Sasanian pressure drove Pitiakhsh Varsken’s apostasy in Tsurtavi (Martyrdom of Shushanik, 475), Vakhtang Gorgasali’s anti-Persian wars, the abolition of Iberian kingship (523/580), and the Lazic War (541–562).',
          ka: 'სასანიანთა პოლიტიკამ გამოიწვია ვარსქენ პიტიახშის განდგომილება („შუშანიკის წამება“), ვახტანგ გორგასლის ომები, ქართლში მეფობის გაუქმება და ეგრისის დიდი ომი (541–562).',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Herodotus’s 18th & 19th Satrapies and Colchis',
          ka: 'ჰეროდოტეს ცნობები: აქემენიანთა XVIII–XIX სატრაპიები და კოლხეთი',
        },
        body: {
          en: 'Herodotus records that Georgian-related tribes (Saspeires in the 18th satrapy; Moschi, Tibareni, Macrones, and Mossynoeci in the 19th) paid regular tribute to Darius I, while Colchians offered voluntary five-year gifts of 100 boys and 100 girls.',
          ka: 'ჰეროდოტეს მიხედვით, სასპერები შედიოდნენ XVIII სატრაპიაში, მოსხები, ტიბარენები და მაკრონები — XIX სატრაპიაში, ხოლო კოლხები ხუთ წელიწადში ერთხელ „ნებაყოფლობით ძღვენს“ უგზავნიდნენ სპარსეთის მეფეს.',
        },
        highlight: 'Achaemenid metalwork found at Akhalgori & Vani',
      },
      {
        heading: {
          en: 'Shapur I, Khosrow I Anushirvan & Mazdak',
          ka: 'შაბურ I, ხოსრო I ანუშირვანი და მაზდაკის მოძრაობა',
        },
        body: {
          en: 'Shapur I humiliated Rome by capturing Emperor Valerian (260 CE, commemorated at Naqsh-e Rostam). After social upheaval led by Mazdak (late 5th c.), Khosrow I Anushirvan (531–579) reformed taxation, fortified Darband, and signed the 562 Peace of Dara recognizing Byzantine suzerainty over Lazika.',
          ka: 'შაბურ I-მა 260 წელს ტყვედ ჩაიგდო რომის იმპერატორი ვალერიანე. მაზდაკელთა სოციალური აჯანყების შემდეგ ხოსრო I ანუშირვანმა (531–579) გაატარა საგადასახადო-სამხედრო რეფორმა, გაამაგრა დარუბანდი და 562 წელს დადო 50-წლიანი ზავი ბიზანტიასთან.',
        },
      },
      {
        heading: {
          en: 'Abolition of Kingship in Kartli & Eristavate Era',
          ka: 'მეფობის გაუქმება ქართლში და ერისმთავრობა',
        },
        body: {
          en: 'Following King Gurgen’s 523 CE rebellion against Kavadh I’s Zoroastrian decrees, Sasanian authorities abolished the Iberian monarchy (c. 523–580) and ruled via Marzpans in Tbilisi until local nobles regained autonomy under Erismtavari Guaram I (588) and Stephanoz I.',
          ka: '523 წელს მეფე გურგენის აჯანყების შემდეგ სასანიანებმა თანდათან გააუქმეს მეფობა ქართლში და მარზპანი დასვეს თბილისში; 588 წელს კი ბიზანტიის დახმარებით აღდგა ქართლის ერისმთავრობა (გუარამ I).',
        },
        highlight: '523 Gurgen Revolt · 541–562 Lazic War · 588 Guaram I',
      },
      {
        heading: {
          en: 'End of the Sasanian Empire & Arab Conquest (651 CE)',
          ka: 'სასანიანთა დაცემა და არაბთა ლაშქრობები (651 წ.)',
        },
        body: {
          en: 'Exhausted by the final 602–628 Byzantine–Sasanian War (in which Heraclius and Khazars besieged Tbilisi in 627–628), Persia fell to the Rashidun Caliphate after Qadisiyyah (636) and Nahavand (642), ending Sasanian rule with Yazdegerd III’s death in 651.',
          ka: '602–628 წლების ბიზანტია-ირანის ომის (რომლის დროსაც ჰერაკლე კეისარმა და ხაზარებმა თბილისი აიღეს) დასრულების შემდეგ, დასუსტებული ირანი არაბთა სახალიფომ დაიპყრო (636 — კადისია, 651 — იეზდიგერდ III-ის სიკვდილი).',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC exams test Achaemenid governance (satrapies, Behistun, Colchian tribute) and link Sasanian Iran directly to Georgian history & hagiography: Peace of Amasya vs. 562 50-Year Peace, Peroz (Shushanik), Vakhtang Gorgasali, and the abolition of Kartli kingship.',
      ka: 'NAEC-ში განსაკუთრებით მნიშვნელოვანია აქემენიანთა სატრაპიები და კოლხთა ძღვენი, ხოლო სასანიანთა ეპოქიდან — პეროზის დროინდელი „შუშანიკის წამება“, ვახტანგ გორგასალი, ეგრისის დიდი ომი (541–562) და 588 წ. ერისმთავრობის აღდგენა.',
    },
    timeline: [
      {
        id: 'iran-1',
        year: { en: '550 – 539 BCE', ka: 'ძვ. წ. 550–539 წწ.' },
        title: { en: 'Cyrus the Great Founds Achaemenid Empire', ka: 'კიროს დიდი აარსებს აქემენიანთა იმპერიას' },
        summary: {
          en: 'Overthrows Median rule, conquers Lydia and Babylon, and issues the Cyrus Cylinder guaranteeing religious tolerance.',
          ka: 'ამარცხებს მიდიას, იპყრობს ლიდიასა და ბაბილონს და გამოსცემს შემწყნარებლობის მანიფესტს (კიროსის ცილინდრი).',
        },
        keyFigures: { en: 'Cyrus II (the Great), Nabonidus', ka: 'კიროს II დიდი, ნაბონიდი' },
        significance: {
          en: 'Created the largest Near Eastern imperial state up to that time.',
          ka: 'შექმნა მანამდე არნახული მასშტაბის მრავალეროვანი იმპერია.',
        },
      },
      {
        id: 'iran-2',
        year: { en: '522 – 486 BCE', ka: 'ძვ. წ. 522–486 წწ.' },
        title: { en: 'Reforms of Darius I & 20 Satrapies', ka: 'დარიოს I-ის რეფორმები და 20 სატრაპია' },
        summary: {
          en: 'Carves the Behistun inscription, builds Persepolis and the 2,700 km Royal Road, introduces Daric coinage, and lists Caucasian tribes in satrapy rolls.',
          ka: 'კვეთს ბეჰისთუნის წარწერას, აგებს პერსეპოლისსა და სამეფო გზას, ჭრის ოქროს დარიკს და აყალიბებს სატრაპიულ სისტემას.',
        },
        keyFigures: { en: 'Darius I', ka: 'დარიოს I' },
        significance: {
          en: 'Model of imperial taxation, courier logistics, and regional administration.',
          ka: 'საიმპერიო ადმინისტრირების, ფინანსური სისტემისა და კომუნიკაციების კლასიკური მოდელი.',
        },
      },
      {
        id: 'iran-3',
        year: { en: '224 – 260 CE', ka: 'ახ. წ. 224–260 წწ.' },
        title: { en: 'Rise of the Sasanians & Shapur I', ka: 'სასანიანთა დინასტიის აღზევება და შაბურ I' },
        summary: {
          en: 'Ardashir I ends Parthian rule; Shapur I defeats three Roman emperors, capturing Valerian in 260 CE.',
          ka: 'არდაშირ I ამხობს პართიას; შაბურ I ამარცხებს რომის იმპერატორებს და 260 წელს ატყვევებს ვალერიანეს.',
        },
        keyFigures: { en: 'Ardashir I, Shapur I, High Priest Kartir', ka: 'არდაშირ I, შაბურ I, ქურუმი ქირდირი' },
        significance: {
          en: 'Turned Iran into an aggressive ideological peer rival to Rome/Byzantium.',
          ka: 'ირანი აქცია რომისა და ბიზანტიის უმთავრეს სამხედრო და იდეოლოგიურ მეტოქედ.',
        },
      },
      {
        id: 'iran-4',
        year: { en: '459 – 484 CE', ka: '459–484 წწ.' },
        title: { en: 'Shah Peroz I, Gorgasali & Shushanik Era', ka: 'შაჰი პეროზ I, ვახტანგ გორგასალი და შუშანიკი' },
        summary: {
          en: 'Sasanian religious coercion in Kartli provokes Vakhtang Gorgasali’s 482 uprising alongside Armenian Vahan Mamikonian; Queen Shushanik is martyred in Tsurtavi.',
          ka: 'შაჰ პეროზის დროს ირანის რელიგიურ ზეწოლას მოჰყვა დედოფალ შუშანიკის მოწამეობა (475) და ვახტანგ გორგასლის 482 წლის აჯანყება.',
        },
        keyFigures: { en: 'Peroz I, Vakhtang I Gorgasali, Saint Shushanik', ka: 'პეროზ I, ვახტანგ I გორგასალი, წმინდა შუშანიკი' },
        significance: {
          en: 'Cemented Christian identity as a core pillar of Georgian political resistance.',
          ka: 'ქრისტიანობა აქცია ქართული სახელმწიფოებრივი თვითმყოფადობის მთავარ საყრდენად.',
        },
      },
      {
        id: 'iran-5',
        year: { en: '541 – 562 CE', ka: '541–562 წწ.' },
        title: { en: 'Khosrow I & The Great War of Lazika', ka: 'ხოსრო I ანუშირვანი და ეგრისის დიდი ომი' },
        summary: {
          en: 'King Gubaz II of Lazika initially invites Sasanian aid against Byzantine abuses, then switches sides; the war ends with the 50-Year Peace of 562 CE.',
          ka: 'ეგრისის მეფე გუბაზ II-ისა და ბიზანტია-ირანის 20-წლიანი ბრძოლა დასრულდა 562 წლის 50-წლიანი ზავით დასავლეთ საქართველოში ბიზანტიის უზენაესობის აღიარებით.',
        },
        keyFigures: { en: 'Khosrow I, Justinian I, King Gubaz II of Lazika', ka: 'ხოსრო I, იუსტინიანე I, გუბაზ II' },
        significance: {
          en: 'Preserved western Georgia inside the Byzantine Christian sphere.',
          ka: 'შეუნარჩუნა დასავლეთ საქართველოს ბიზანტიური ქრისტიანული ორიენტაცია.',
        },
      },
      {
        id: 'iran-6',
        year: { en: '627 – 651 CE', ka: '627–651 წწ.' },
        title: { en: 'Fall of Ctesiphon & End of Sasanian Dynasty', ka: 'ბიზანტიასთან ომი და სასანიანთა დასასრული' },
        summary: {
          en: 'After Heraclius’s devastating campaign (including the 627–628 siege of Tbilisi), weakened Sasanian Iran falls to Arab Muslim armies by 651 CE.',
          ka: 'ჰერაკლე კეისართან დამანგრეველი ომის შემდეგ (627–628 წწ. თბილისის ალყა), დასუსტებული სასანიანთა ირანი არაბთა სახალიფომ დაიპყრო.',
        },
        keyFigures: { en: 'Khosrow II, Emperor Heraclius, Yazdegerd III', ka: 'ხოსრო II, ჰერაკლე კეისარი, იეზდიგერდ III' },
        significance: {
          en: 'Ended a millennium of ancient Persian imperial rule and opened the Arab era in the Caucasus.',
          ka: 'დაასრულა ძველი სპარსული იმპერიების ათასწლოვანი ეპოქა და კავკასიაში არაბობის ხანა დაიწყო.',
        },
      },
    ],
  },

  {
    id: 'hist-alexander',
    subjectId: 'history',
    title: {
      en: 'Alexander the Great & the Hellenistic World',
      ka: 'ალექსანდრე მაკედონელი და ელინისტური ეპოქა',
    },
    subtitle: {
      en: 'From the Macedonian Phalanx and Gaugamela to Hellenistic Kingdoms & Kartli’s Origins',
      ka: 'მაკედონური ფალანგიდან და გავგამელადან ელინისტურ სახელმწიფოებამდე და ქართლის კავშირამდე',
    },
    eraOrDomain: {
      en: '359 BCE – 146 BCE',
      ka: 'ძვ. წ. 359 – ძვ. წ. 146 წწ.',
    },
    readingMinutes: 12,
    overview: {
      en: 'Philip II forged Macedonia into Greece’s dominant military power; his son Alexander III ("the Great") conquered the entire Achaemenid Empire from Egypt to the Indus River in just eleven years (334–323 BCE). Though his empire fractured among the Diadochi after his death in Babylon, Greek language and science fused with Eastern traditions to create the Hellenistic Age.',
      ka: 'ფილიპე II-მ მაკედონია ბალკანეთის უძლიერეს სამხედრო ძალად აქცია, ხოლო მისმა ძემ — ალექსანდრე მაკედონელმა — თერთმეტ წელიწადში (ძვ. წ. 334–323) გაანადგურა აქემენიანთა ირანი ეგვიპტიდან ინდოეთამდე. მისი გარდაცვალების შემდეგ იმპერია დიადოქოსებმა გაინაწილეს, რამაც დაბადა ელინისტური კულტურა.',
    },
    keyConcepts: [
      {
        term: { en: 'Philip II & the Sarissa Phalanx', ka: 'ფილიპე II და მაკედონური ფალანგა' },
        detail: {
          en: 'Equipped infantry with 5–6m sarissa pikes paired with Companion heavy cavalry, defeating Athens and Thebes at Chaeronea (338 BCE) to form the League of Corinth.',
          ka: 'გრძელი შუბებით (სარისებით) აღჭურვილმა ფალანგამ და მძიმე კავალერიამ ძვ. წ. 338 წელს ქერონეასთან დაამარცხა ბერძნები და შექმნა კორინთოს კავშირი.',
        },
      },
      {
        term: { en: 'Decisive Battles Against Darius III', ka: 'გამარჯვებები დარიოს III-ზე' },
        detail: {
          en: 'Alexander shattered Persian resistance at Granicus (334 BCE), Issus (333 BCE), the Siege of Tyre (332 BCE), and Gaugamela (331 BCE), taking Babylon, Susa, and Persepolis.',
          ka: 'ალექსანდრემ ზედიზედ მოიგო გრანიკოსის (334), ისოსის (333), ტვიროსისა და გადამწყვეტი გავგამელას (331) ბრძოლები, რის შემდეგაც დაეუფლა ბაბილონსა და პერსეპოლისს.',
        },
      },
      {
        term: { en: 'Diadochi & The Georgian Chronicle Context', ka: 'დიადოქოსები და ქართული მატიანის გადმოცემა' },
        detail: {
          en: 'After 323 BCE generals split the empire (Ptolemies in Egypt, Seleucids in Syria/Persia, Antigonids in Macedon). Medieval Georgian chronicles (*Moktsevay Kartlisay* / *Kartlis Tskhovreba*) link Azon’s rule in Mtskheta to Alexander’s legendary northern march before Pharnavaz I.',
          ka: 'ალექსანდრეს სიკვდილის შემდეგ იმპერია დაიშალა პტოლემეების (ეგვიპტე), სელევკიდებისა (სირია-ირანი) და ანტიგონიდების სამეფოებად; ქართული მატიანეები („მოქცევაჲ ქართლისაჲ“) კი აზონის მმართველობას სწორედ ალექსანდრეს ლაშქრობას უკავშირებენ.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Tactical Genius at Issus & Gaugamela',
          ka: 'სამხედრო ტაქტიკა ისოსთან და გავგამელასთან',
        },
        body: {
          en: 'At Gaugamela (331 BCE), vastly outnumbered by Darius III’s scythed chariots and elephants, Alexander stretched the Persian left flank laterally with an oblique cavalry advance, then drove a wedge directly toward Darius’s royal center.',
          ka: 'გავგამელას ბრძოლაში (ძვ. წ. 331) ალექსანდრემ ალმაცერი მანევრით გაწელა სპარსელთა მარცხენა ფლანგი, შექმნა ხვრელი ფალანგასა და კავალერიას შორის და სოლისებრი დარტყმით გაარღვია დარიოს III-ის ცენტრი.',
        },
        highlight: '334 Granicus · 333 Issus · 331 Gaugamela · 326 Hydaspes',
      },
      {
        heading: {
          en: 'Hellenistic Synthesis & Alexandria',
          ka: 'ელინიზმი და ალექსანდრიის სამეცნიერო ცენტრი',
        },
        body: {
          en: 'Greek merged with Egyptian, Mesopotamian, and Persian heritage: Koine Greek became the international lingua franca, and Ptolemaic Alexandria’s Museion and Library fostered Euclid, Archimedes, and Eratosthenes (who calculated Earth’s circumference).',
          ka: 'ბერძნული და აღმოსავლური კულტურების შერწყმით შეიქმნა ელინიზმი. კოინე იქცა საერთაშორისო ენად, ხოლო ალექსანდრიის მუსეიონსა და ბიბლიოთეკაში მოღვაწეობდნენ ევკლიდე, არქიმედე და ერატოსთენე.',
        },
      },
      {
        heading: {
          en: 'Hellenistic Impact on Colchis & Iberia',
          ka: 'ელინისტური კავშირები კოლხეთსა და იბერიასთან',
        },
        body: {
          en: 'Although modern historians show Alexander himself did not march through Iberia, Hellenistic monetary trade (Alexander gold staters imitated in Colchis, Seleucid contacts) profoundly influenced early Kingdom of Kartli under Pharnavaz I (c. 299 BCE).',
          ka: 'თანამედროვე ისტორიოგრაფიით ალექსანდრე უშუალოდ ქართლში არ შემოსულა, თუმცა ელინისტურმა ვაჭრობამ (ალექსანდრეს სტატერების მინაბაძები კოლხეთში, სელევკიდებთან კავშირი) დიდი გავლენა მოახდინა ფარნავაზ I-ის ქართლის სამეფოზე.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC History tests the sequence of Alexander’s major battles (Granicus, Issus, Gaugamela, Hydaspes), the Diadochi kingdoms (Seleucids, Ptolemies), Hellenistic Alexandria, and the critical comparison between Leonti Mroveli’s chronicle of Alexander/Azon and modern historiography.',
      ka: 'NAEC-ში მოწმდება ალექსანდრეს ბრძოლების თანმიმდევრობა, დიადოქოსთა სამეფოები (პტოლემეები, სელევკიდები), ელინისტური მეცნიერება და ქართული მატიანის (აზონი და ფარნავაზი) კრიტიკული შედარება რეალურ ისტორიასთან.',
    },
    timeline: [
      {
        id: 'alex-1',
        year: { en: '338 BCE', ka: 'ძვ. წ. 338 წ.' },
        title: { en: 'Battle of Chaeronea & League of Corinth', ka: 'ქერონეას ბრძოლა და კორინთოს კავშირი' },
        summary: {
          en: 'Philip II and young Alexander defeat Athens and Thebes, uniting Greek city-states under Macedonian hegemony.',
          ka: 'ფილიპე II-მ და ჭაბუკმა ალექსანდრემ დაამარცხეს ათენ-თებეს კოალიცია და გააერთიანეს საბერძნეთი.',
        },
        keyFigures: { en: 'Philip II, Alexander, Demosthenes', ka: 'ფილიპე II, ალექსანდრე, დემოსთენე' },
        significance: {
          en: 'Ended classical Greek polis independence and opened the road to Asia.',
          ka: 'დაასრულა დამოუკიდებელი ბერძნული პოლისების ხანა და შექმნა აზიაში ლაშქრობის პლაცდარმი.',
        },
      },
      {
        id: 'alex-2',
        year: { en: '334 – 333 BCE', ka: 'ძვ. წ. 334–333 წწ.' },
        title: { en: 'Granicus & Battle of Issus', ka: 'გრანიკოსი და ისოსის ბრძოლა' },
        summary: {
          en: 'Alexander liberates Ionian Greek cities after Granicus and defeats Darius III directly at Issus, capturing the Persian royal treasury and family.',
          ka: 'გრანიკოსთან გამარჯვების შემდეგ ალექსანდრემ ისოსთან დაამარცხა დარიოს III-ის მთავარი არმია.',
        },
        keyFigures: { en: 'Alexander III, Darius III, Parmenion', ka: 'ალექსანდრე III, დარიოს III, პარმენიონი' },
        significance: {
          en: 'Broke Achaemenid control over Asia Minor and Syria.',
          ka: 'სპარსეთს დააკარგვინა მცირე აზია და ხმელთაშუა ზღვის აღმოსავლეთი სანაპირო.',
        },
      },
      {
        id: 'alex-3',
        year: { en: '332 – 331 BCE', ka: 'ძვ. წ. 332–331 წწ.' },
        title: { en: 'Egypt, Alexandria & Battle of Gaugamela', ka: 'ეგვიპტე, ალექსანდრია და გავგამელა' },
        summary: {
          en: 'Founds Alexandria in Egypt, consults the Oracle of Siwa, and wins the decisive victory at Gaugamela (331 BCE), ending Achaemenid rule.',
          ka: 'ეგვიპტეში დააარსა ალექსანდრია, ხოლო 331 წელს გავგამელასთან საბოლოოდ დაამხო აქემენიანთა იმპერია.',
        },
        keyFigures: { en: 'Alexander III, Darius III', ka: 'ალექსანდრე III, დარიოს III' },
        significance: {
          en: 'Made Alexander master of Mesopotamia and Persia.',
          ka: 'ალექსანდრე აქცია აზიისა და ხმელთაშუაზღვისპირეთის ერთპიროვნულ მბრძანებლად.',
        },
      },
      {
        id: 'alex-4',
        year: { en: '326 BCE', ka: 'ძვ. წ. 326 წ.' },
        title: { en: 'Battle of the Hydaspes in India', ka: 'ჰიდასპეს ბრძოლა ინდოეთში' },
        summary: {
          en: 'Alexander defeats King Porus’s war elephants in Punjab before his exhausted veterans refuse to cross the Hyphasis River.',
          ka: 'ალექსანდრემ დაამარცხა ინდოეთის მეფე პოროსი, თუმცა დაღლილმა ჯარმა უარი თქვა აღმოსავლეთით სვლის გაგრძელებაზე.',
        },
        keyFigures: { en: 'Alexander III, King Porus', ka: 'ალექსანდრე III, მეფე პოროსი' },
        significance: {
          en: 'Marked the easternmost limit of Alexander’s conquests.',
          ka: 'განსაზღვრა ალექსანდრეს იმპერიის უკიდურესი აღმოსავლეთი საზღვარი.',
        },
      },
      {
        id: 'alex-5',
        year: { en: '323 – 301 BCE', ka: 'ძვ. წ. 323–301 წწ.' },
        title: { en: 'Death in Babylon & Diadochi Partition', ka: 'გარდაცვალება ბაბილონში და დიადოქოსთა ომები' },
        summary: {
          en: 'After Alexander dies at age 32 in Babylon, his generals fight the Wars of the Diadochi, culminating at Ipsus (301 BCE) into Hellenistic monarchies.',
          ka: 'ბაბილონში 32 წლის ალექსანდრეს სიკვდილის შემდეგ სარდლებმა (დიადოქოსებმა) იმპერია რამდენიმე სამეფოდ გაინაწილეს.',
        },
        keyFigures: { en: 'Ptolemy I, Seleucus I, Antigonus, Lysimachus', ka: 'პტოლემე I, სელევკოს I, ანტიგონე' },
        significance: {
          en: 'Ushered in the three-century Hellenistic era across Eurasia and influenced early Kartli.',
          ka: 'დაიწყო სამსაუკუნოვანი ელინისტური ეპოქა, რომელმაც გავლენა იქონია ანტიკურ ქართლსა და კოლხეთზე.',
        },
      },
    ],
  },

  {
    id: 'hist-rome-complete',
    subjectId: 'history',
    title: {
      en: 'Complete History of Rome: Kingdom, Republic & Empire',
      ka: 'რომის სრული ისტორია: სამეფო, რესპუბლიკა და იმპერია',
    },
    subtitle: {
      en: 'From 753 BCE and the Punic Wars to Pompey in Iberia, Pax Romana & the Fall of the West',
      ka: 'ძვ. წ. 753 წლიდან და პუნიკური ომებიდან პომპეუსის იბერიულ ლაშქრობამდე, პრინციპატსა და 476 წლამდე',
    },
    eraOrDomain: {
      en: '753 BCE – 565 CE',
      ka: 'ძვ. წ. 753 – ახ. წ. 565 წწ.',
    },
    readingMinutes: 18,
    overview: {
      en: 'Rome evolved from a small Tiber monarchy (753–509 BCE) into an expansionist Republic forged by citizen legions and the Punic Wars, then into a Mediterranean Empire under Augustus (27 BCE) and Constantine. Its legions reshaped European law, engineering, and Christianity—and directly entered Georgian history during Pompey’s 65 BCE campaign in Iberia and Colchis.',
      ka: 'რომმა განვლო უნიკალური გზა ტიბრის ნაპირზე დაარსებული სამეფოდან (ძვ. წ. 753–509) ხმელთაშუა ზღვის რესპუბლიკამდე, ხოლო ოქტავიანე ავგუსტუსის შემდეგ — მსოფლიო იმპერიამდე. რომაულმა სამართალმა, გზებმა და ქრისტიანობამ შექმნა ევროპული ცივილიზაცია, ხოლო პომპეუსის ძვ. წ. 65 წლის ლაშქრობამ რომი უშუალოდ დააკავშირა იბერიასა და კოლხეთს.',
    },
    keyConcepts: [
      {
        term: { en: 'Roman Kingdom & Republic (753–27 BCE)', ka: 'რომის სამეფო და რესპუბლიკა' },
        detail: {
          en: 'After expelling Tarquinius Superbus in 509 BCE, Rome balanced Consuls, the Senate, and Plebeian Tribunes; codified the Twelve Tables (450 BCE); and defeated Carthage in three Punic Wars.',
          ka: 'ძვ. წ. 509 წელს ტარკვინიუს ამაყის განდევნის შემდეგ დამყარდა რესპუბლიკა (კონსულები, სენატი, სახალხო ტრიბუნები), შეიქმნა XII ტაბულის კანონები და მოიგო სამი პუნიკური ომი.',
        },
      },
      {
        term: { en: 'Pompey in Georgia (65 BCE) & Caesar', ka: 'პომპეუსი საქართველოში (ძვ. წ. 65) და კეისარი' },
        detail: {
          en: 'Pursuing Mithridates VI, Pompey invaded Iberia, defeated King Artag near Mtskheta, and marched to Colchis; later Julius Caesar crossed the Rubicon (49 BCE), ending the Republic.',
          ka: 'მითრიდატე VI-სთან ომისას გნეუს პომპეუსმა ძვ. წ. 65 წელს დაამარცხა ქართლის მეფე არტაგი მცხეთასთან და გადავიდა კოლხეთში; შემდეგ იულიუს კეისარმა გადალახა რუბიკონი (49 წ.).',
        },
      },
      {
        term: { en: 'Principate, Constantine & 476 CE', ka: 'პრინციპატი, კონსტანტინე და დასავლეთის დაცემა' },
        detail: {
          en: 'Augustus launched two centuries of Pax Romana; Diocletian created the Tetrarchy; Constantine legalized Christianity (313) and founded Constantinople (330); Western Rome fell in 476 CE while Eastern Rome (Byzantium) endured.',
          ka: 'ავგუსტუსმა დაამკვიდრა „რომაული მშვიდობა“ (Pax Romana); დიოკლეტიანემ დანერგა ტეტრარქია; კონსტანტინემ გამოსცა მილანის ედიქტი (313); დასავლეთ რომი დაეცა 476 წელს, აღმოსავლეთმა (ბიზანტიამ) კი იარსება 1453 წლამდე.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Struggle of the Orders & Republican Constitution',
          ka: 'პატრიციებისა და პლებეების ბრძოლა და რესპუბლიკის სტრუქტურა',
        },
        body: {
          en: 'Plebeians won political equality through strikes (secessio), gaining veto-bearing Tribunes of the Plebs, the Twelve Tables written law (451–450 BCE), and access to the dual annual Consulship (Lex Licinia Sextia, 367 BCE).',
          ka: 'პლებეებმა სეცესიების (გაფიცვების) გზით მოიპოვეს ვეტოს უფლების მქონე სახალხო ტრიბუნები, XII დაფის კანონები (ძვ. წ. 450) და კონსულის თანამდებობის დაკავების უფლება.',
        },
        highlight: 'SPQR · 2 Consuls (1 yr) · Senate · Tribunes of the Plebs',
      },
      {
        heading: {
          en: 'Punic Wars & Crisis of the Late Republic',
          ka: 'პუნიკური ომები და რესპუბლიკის კრიზისი',
        },
        body: {
          en: 'Rome won Sicily in the First Punic War (264–241 BCE), survived Hannibal’s victories at Trasimene and Cannae before Scipio Africanus triumphed at Zama (202 BCE), and razed Carthage in 146 BCE. Landlessness then sparked the Gracchi reforms, Marius’s professional army, Sulla’s dictatorship, and Spartacus’s revolt.',
          ka: 'პირველ პუნიკურ ომში რომმა მოიპოვა სიცილია; მეორეში ჰანიბალის (კანეს ბრძოლა) შემდეგ სციპიონ აფრიკელმა ზამასთან გაიმარჯვა (202); 146 წელს კართაგენი განადგურდა. შემდგომ ძმები გრაკხუსების, მარიუს-სულას და სპარტაკის აჯანყებებმა რესპუბლიკა შეარყია.',
        },
      },
      {
        heading: {
          en: 'Iberia–Rome Relations: Artag (65 BCE) & Pharsman II Kveli',
          ka: 'იბერია-რომის ურთიერთობები: არტაგიდან ფარსმან II ქველამდე',
        },
        body: {
          en: 'In 65 BCE Pompey defeated King Artag at Armazi and made Iberia Rome’s "friend and ally". Under Emperor Antoninus Pius (c. 141–144 CE), King Pharsman II Kveli visited Rome with his retinue and received the rare honor of an equestrian statue in the Temple of Bellona.',
          ka: 'ძვ. წ. 65 წელს პომპეუსმა არტაგ მეფესთან ზავით იბერია რომის „მეგობრად და მოკავშირედ“ გამოაცხადა. II საუკუნეში (დაახლ. 142 წ.) იბერიის მეფე ფარსმან II ქველი ეწვია რომს, სადაც იმპერატორმა ანტონინუს პიუსმა მას ბელონას ტაძარში ცხენოსანი ქანდაკება დაუდგა.',
        },
        highlight: 'Armazi, Pharsman II Kveli & Roman Legions in Lazika (Apsaros)',
      },
      {
        heading: {
          en: 'Diocletian, Constantine & Fall of Western Rome (476 CE)',
          ka: 'დომინატი, ქრისტიანობის გამარჯვება და 476 წელი',
        },
        body: {
          en: 'After the 3rd-century crisis, Diocletian instituted the Dominate and Tetrarchy (293 CE). Constantine issued the Edict of Milan (313), convened Nicaea (325), and moved the capital to Constantinople (330). Theodosius I made Christianity the state religion (380) and split East/West in 395; Germanic chief Odoacer deposed Romulus Augustulus in 476 CE.',
          ka: 'III ს. კრიზისის შემდეგ დიოკლეტიანემ დაამყარა დომინატი. კონსტანტინემ 313 წ. მილანის ედიქტით ნებადართული გახადა ქრისტიანობა და 330 წ. დედაქალაქი კონსტანტინოპოლში გადაიტანა. 395 წ. იმპერია ორად გაიყო, 476 წელს კი ოდოაკრმა დაამხო დასავლეთ რომის ბოლო იმპერატორი რომულუს ავგუსტულუსი.',
        },
      },
    ],
    naecFocus: {
      en: 'Rome is one of NAEC History’s highest-yield world history modules: expect chronology on Punic Wars, Gracchi, First/Second Triumvirate, Edict of Milan (313), 395 split, 476 CE fall, and Georgian-Roman ties (Pompey 65 BCE & Pharsman II Kveli).',
      ka: 'რომის ისტორია NAEC-ის ერთ-ერთი უმთავრესი თემაა: მოდის პუნიკური ომები, ტრიუმვირატები, პომპეუსის 65 წლის ლაშქრობა, ფარსმან II ქველის ვიზიტი, მილანის ედიქტი (313), ნიკეის კრება (325), 395 წლის გაყოფა და 476 წელი.',
    },
    timeline: [
      {
        id: 'rome-1',
        year: { en: '753 – 509 BCE', ka: 'ძვ. წ. 753–509 წწ.' },
        title: { en: 'Regal Period (Seven Kings of Rome)', ka: 'რომის სამეფო ხანა (შვიდი მეფე)' },
        summary: {
          en: 'From Romulus’s legendary founding on the Palatine Hill to Etruscan urban reforms under Servius Tullius and the expulsion of Tarquinius Superbus in 509 BCE.',
          ka: 'რომულუსის მიერ რომის დაარსებიდან სერვიუს ტულიუსის რეფორმებამდე და 509 წელს უკანასკნელი მეფის, ტარკვინიუს ამაყის განდევნამდე.',
        },
        keyFigures: { en: 'Romulus, Numa Pompilius, Servius Tullius, Tarquinius Superbus', ka: 'რომულუსი, სერვიუს ტულიუსი, ტარკვინიუს ამაყი' },
        significance: {
          en: 'Established Rome’s Senate, religious offices, and civic calendar.',
          ka: 'შექმნა სენატი, რომაული რელიგიური ინსტიტუტები და სამხედრო-ცენზური კლასები.',
        },
      },
      {
        id: 'rome-2',
        year: { en: '450 BCE', ka: 'ძვ. წ. 450 წ.' },
        title: { en: 'Law of the Twelve Tables', ka: 'თორმეტი დაფის (ტაბულის) კანონები' },
        summary: {
          en: 'Patricians and Plebeians codify Roman civil and procedural law publicly in the Forum, preventing arbitrary aristocratic rulings.',
          ka: 'პატრიციებისა და პლებეების დაპირისპირების შედეგად ფორუმზე გამოიკრა პირველი წერილობითი სამოქალაქო კანონები.',
        },
        keyFigures: { en: 'Decemviri, Plebeian Tribunes', ka: 'დეცემვირები, სახალხო ტრიბუნები' },
        significance: {
          en: 'Foundation stone of Roman jurisprudence and later European civil law.',
          ka: 'რომაული და მთელი ევროპული სამოქალაქო სამართლის ქვაკუთხედი.',
        },
      },
      {
        id: 'rome-3',
        year: { en: '264 – 146 BCE', ka: 'ძვ. წ. 264–146 წწ.' },
        title: { en: 'The Three Punic Wars', ka: 'სამი პუნიკური ომი კართაგენთან' },
        summary: {
          en: 'Rome battles Carthage for Mediterranean supremacy—enduring Hannibal’s invasion at Cannae (216 BCE), winning at Zama (202 BCE), and destroying Carthage in 146 BCE.',
          ka: 'რომმა დაამარცხა ჰანიბალის კართაგენი (კანეს 216, ზამას 202 წწ. ბრძოლები) და 146 წელს მთლიანად დაანგრია ქალაქი კართაგენი.',
        },
        keyFigures: { en: 'Hannibal Barca, Scipio Africanus, Cato the Elder', ka: 'ჰანიბალი, სციპიონ აფრიკელი, კატონი' },
        significance: {
          en: 'Transformed Rome from an Italian power into master of the western Mediterranean.',
          ka: 'აქცია რომი ხმელთაშუა ზღვის უძლეველ ზესახელმწიფოდ.',
        },
      },
      {
        id: 'rome-4',
        year: { en: '133 – 71 BCE', ka: 'ძვ. წ. 133–71 წწ.' },
        title: { en: 'Gracchi Reforms, Marius, Sulla & Spartacus', ka: 'გრაკხუსები, მარიუსი, სულა და სპარტაკი' },
        summary: {
          en: 'Land crisis sparks the Gracchi brothers’ assassinations, Marius’s professional volunteer legions, Sulla’s civil war, and Spartacus’s massive slave uprising (73–71 BCE).',
          ka: 'აგრარულმა კრიზისმა გამოიწვია გრაკხუსების რეფორმები, მარიუსის სამხედრო რეფორმა, სულას დიქტატურა და სპარტაკის აჯანყება.',
        },
        keyFigures: { en: 'Tiberius & Gaius Gracchus, Gaius Marius, Sulla, Spartacus', ka: 'ძმები გრაკხუსები, მარიუსი, სულა, სპარტაკი' },
        significance: {
          en: 'Army loyalty shifted from the Senate to ambitious generals, fatal to Republican stability.',
          ka: 'ჯარი დაემორჩილა არა სენატს, არამედ სარდლებს, რამაც დააჩქარა რესპუბლიკის დაცემა.',
        },
      },
      {
        id: 'rome-5',
        year: { en: '65 BCE', ka: 'ძვ. წ. 65 წ.' },
        title: { en: 'Pompey’s Campaign in Iberia & Colchis', ka: 'პომპეუსის ლაშქრობა იბერიასა და კოლხეთში' },
        summary: {
          en: 'Gnaeus Pompey defeats Mithridates VI of Pontus, storms Armaztsikhe against Iberian King Artag, crosses into Colchis, and binds Iberia as Rome’s ally.',
          ka: 'გნეუს პომპეუსმა მითრიდატესთან ომისას აიღო არმაზციხე, დააზავა მეფე არტაგი, გაიარა კოლხეთი და იბერია რომის მოკავშირედ აქცია.',
        },
        keyFigures: { en: 'Gnaeus Pompey, King Artag of Iberia, Mithridates VI', ka: 'გნეუს პომპეუსი, ქართლის მეფე არტაგი, მითრიდატე VI' },
        significance: {
          en: 'Brought Georgian kingdoms directly into the Roman Mediterranean diplomatic orbit.',
          ka: 'ქართული სამეფოები უშუალოდ ჩართო რომაული მსოფლიო პოლიტიკის სისტემაში.',
        },
      },
      {
        id: 'rome-6',
        year: { en: '49 – 44 BCE', ka: 'ძვ. წ. 49–44 წწ.' },
        title: { en: 'Julius Caesar, Rubicon & Ides of March', ka: 'იულიუს კეისარი, რუბიკონი და 44 წელი' },
        summary: {
          en: 'After conquering Gaul, Caesar crosses the Rubicon (49 BCE), defeats Pompey at Pharsalus (48 BCE), becomes Dictator Perpetuo, and is assassinated on March 15, 44 BCE.',
          ka: 'გალიის დაპყრობის შემდეგ კეისარმა გადალახა რუბიკონი, ფარსალოსთან დაამარცხა პომპეუსი, გახდა მუდმივი დიქტატორი და მოკლეს ძვ. წ. 44 წლის 15 მარტს.',
        },
        keyFigures: { en: 'Gaius Julius Caesar, Brutus, Cassius, Cleopatra VII', ka: 'იულიუს კეისარი, ბრუტუსი, კასიუსი, კლეოპატრა VII' },
        significance: {
          en: 'Shattered the old senatorial oligarchy beyond restoration.',
          ka: 'საბოლოოდ დაასრულა ტრადიციული სენატორული რესპუბლიკის ეპოქა.',
        },
      },
      {
        id: 'rome-7',
        year: { en: '27 BCE – 180 CE', ka: 'ძვ. წ. 27 – ახ. წ. 180 წწ.' },
        title: { en: 'Augustus, Principate & Pax Romana', ka: 'ავგუსტუსი, პრინციპატი და Pax Romana' },
        summary: {
          en: 'After Actium (31 BCE), Octavian becomes Augustus (27 BCE), inaugurating two centuries of imperial peace peaking under Trajan, Hadrian, Antoninus Pius, and Marcus Aurelius.',
          ka: 'აქციუმის ბრძოლის (ძვ. წ. 31) შემდეგ ოქტავიანემ მიიღო ავგუსტუსის ტიტული და საფუძველი ჩაუყარა „რომაულ მშვიდობას“, რომელიც ტრაიანესა და მარკუს ავრელიუსის დროს აყვავდა.',
        },
        keyFigures: { en: 'Augustus, Trajan, Hadrian, Antoninus Pius, King Pharsman II', ka: 'ავგუსტუსი, ტრაიანე, ადრიანე, ანტონინუს პიუსი, ფარსმან II' },
        significance: {
          en: 'Height of Roman territory, urban architecture, trade, and Iberian-Roman alliance.',
          ka: 'რომის იმპერიის უმაღლესი ტერიტორიული და ეკონომიკური ძლიერების ხანა.',
        },
      },
      {
        id: 'rome-8',
        year: { en: '284 – 337 CE', ka: '284–337 წწ.' },
        title: { en: 'Diocletian’s Tetrarchy & Constantine the Great', ka: 'დიოკლეტიანე და კონსტანტინე დიდი' },
        summary: {
          en: 'Diocletian stabilizes the empire via the Tetrarchy; Constantine legalizes Christianity (Edict of Milan, 313 CE), summons Nicaea (325), and dedicates Constantinople (330).',
          ka: 'დიოკლეტიანემ გაატარა ტეტრარქიის რეფორმა; კონსტანტინემ გამოსცა მილანის ედიქტი (313), მოიწვია ნიკეის I კრება (325) და ააგო კონსტანტინოპოლი (330).',
        },
        keyFigures: { en: 'Diocletian, Constantine I, King Mirian III of Kartli', ka: 'დიოკლეტიანე, კონსტანტინე I, მირიან III' },
        significance: {
          en: 'Synchronized Christian transformation across both the Roman Empire and Kartli.',
          ka: 'ქრისტიანობის ლეგალიზაციას დაემთხვა ქართლის გაქრისტიანება წმინდა ნინოს მისიით.',
        },
      },
      {
        id: 'rome-9',
        year: { en: '395 – 476 CE', ka: '395–476 წწ.' },
        title: { en: 'Imperial Split & Fall of Western Rome', ka: 'იმპერიის გაყოფა (395) და დასავლეთის დაცემა (476)' },
        summary: {
          en: 'Upon Theodosius I’s death in 395 CE the empire permanently divides; Gothic/Vandal invasions weaken the West until Odoacer deposes Romulus Augustulus in 476 CE.',
          ka: 'თეოდოსიუს I-ის სიკვდილის შემდეგ (395 წ.) იმპერია ორად გაიყო; ხალხთა დიდი გადასახლების ფონზე 476 წელს ოდოაკრმა დაამხო დასავლეთ რომის უკანასკნელი იმპერატორი.',
        },
        keyFigures: { en: 'Theodosius I, Alaric, Attila, Odoacer, Romulus Augustulus', ka: 'თეოდოსიუს I, ალარიხი, ატილა, ოდოაკრი' },
        significance: {
          en: 'Traditional end of Antiquity and beginning of the European Middle Ages.',
          ka: 'ანტიკური ხანის დასასრული და შუა საუკუნეების დასაწყისი დასავლეთ ევროპაში.',
        },
      },
      {
        id: 'rome-10',
        year: { en: '527 – 565 CE', ka: '527–565 წწ.' },
        title: { en: 'Justinian I & Eastern Roman (Byzantine) Continuity', ka: 'იუსტინიანე I და აღმოსავლეთ რომის (ბიზანტიის) აყვავება' },
        summary: {
          en: 'Eastern Rome flourishes under Justinian I—building Hagia Sophia, codifying Roman law (Corpus Juris Civilis), and contesting Lazika with Sasanian Persia.',
          ka: 'აღმოსავლეთ რომის იმპერიამ (ბიზანტიამ) იუსტინიანე I-ის დროს ააგო აია-სოფია, შექმნა სამოქალაქო სამართლის კრებული და დაიცვა ეგრისი ირანისგან.',
        },
        keyFigures: { en: 'Justinian I, Empress Theodora, Belisarius, Gubaz II', ka: 'იუსტინიანე I, თეოდორა, ველისარიუსი' },
        significance: {
          en: 'Preserved Roman legal and imperial heritage for another nine centuries.',
          ka: 'კიდევ ცხრა საუკუნით გააგრძელა რომაული სახელმწიფოებრივი და სამართლებრივი ტრადიცია.',
        },
      },
    ],
  },
];
