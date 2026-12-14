import type { QuizQuestion, StudyTopic, SubjectInfo } from '../types/talga';
import { EXPANSION_QUIZ_QUESTIONS } from './expansionQuizzes';
import { HAGIOGRAPHY_AND_GRAMMAR_TOPICS } from './hagiographyAndGrammar';
import { HISTORY_EXPANSION_TOPICS } from './historyExpansion';

export const HERO_IMAGE_URL = '/src/assets/images/hero_talga_wave_1797232741059.jpg';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'history',
    title: {
      en: 'History',
      ka: 'ისტორია',
    },
    tagline: {
      en: 'Interactive Timelines · NAEC Source Prep',
      ka: 'ინტერაქტიული ქრონოლოგია · NAEC წყაროები',
    },
    description: {
      en: 'Trace Ancient Civilizations, Achaemenid & Sasanian Iran, Alexander the Great, and the complete History of Rome alongside Colchis, Iberia, the Georgian Golden Age, and modern statehood.',
      ka: 'შეისწავლე ძველი ცივილიზაციები, აქემენიანთა და სასანიანთა ირანი, ალექსანდრე მაკედონელი და რომის სრული ისტორია კოლხეთთან, ოქროს ხანასა და რესპუბლიკასთან ერთად.',
    },
    imageUrl: '/src/assets/images/subject_history_caucasus_1797232741762.jpg',
    topicCountLabel: {
      en: '7 Deep Guides · 41 Milestones · NAEC Set',
      ka: '7 ვრცელი გზამკვლევი · 41 თარიღი · NAEC ტესტი',
    },
  },
  {
    id: 'math',
    title: {
      en: 'Mathematics',
      ka: 'მათემატიკა',
    },
    tagline: {
      en: 'Live Visualizers · NAEC Problem Solving',
      ka: 'ცოცხალი გრაფიკები · NAEC ამოცანები',
    },
    description: {
      en: 'Manipulate quadratic coefficients, harmonic wave amplitudes, and tangent derivatives in real time alongside full formula reference notes and NAEC-style open-response proofs.',
      ka: 'მართე კვადრატული პარამეტრები, ჰარმონიული ტალღები და წარმოებულის მხები რეალურ დროში, ფორმულების ცნობართან და NAEC ამოცანებთან ერთად.',
    },
    imageUrl: '/src/assets/images/subject_math_geometry_1797232741809.jpg',
    topicCountLabel: {
      en: '3 Live Models · 12 Steps · NAEC Set',
      ka: '3 ცოცხალი მოდელი · 12 ნაბიჯი · NAEC ტესტი',
    },
  },
  {
    id: 'literature',
    title: {
      en: 'Georgian Language & Literature',
      ka: 'ქართული ენა და ლიტერატურა',
    },
    tagline: {
      en: 'Full Hagiography · Grammar Lab · NAEC Prep',
      ka: 'სრული ჰაგიოგრაფია · გრამატიკა · NAEC რედაქტირება',
    },
    description: {
      en: 'Read complete chapter-by-chapter Hagiography (Shushanik, Abo, Grigol Khandzteli) with glossaries, master Phonetics, Morphology, Syntax & Orthography, plus Rustaveli, Ilia, Vazha, and Galaktion.',
      ka: 'წაიკითხე სრული ჰაგიოგრაფიული ტექსტები ლექსიკონით (შუშანიკი, აბო, გრიგოლ ხანძთელი), შეისწავლე ფონეტიკა, მორფოლოგია, სინტაქსი, მართლწერა და კლასიკური ლიტერატურა.',
    },
    imageUrl: '/src/assets/images/subject_georgian_literature_1797232744237.jpg',
    topicCountLabel: {
      en: '8 Guides · 26 Chapters · Grammar & NAEC',
      ka: '8 მოდული · 26 თავი · გრამატიკა და NAEC',
    },
  },
];

export const STUDY_TOPICS: StudyTopic[] = [
  // ===================== HISTORY =====================
  {
    id: 'hist-colchis-iberia',
    subjectId: 'history',
    title: {
      en: 'Ancient Colchis & Iberia',
      ka: 'ძველი კოლხეთი და იბერია',
    },
    subtitle: {
      en: 'Early Georgian statehood between the Black Sea and the Caucasus',
      ka: 'ქართული სახელმწიფოებრიობის სათავეებთან შავ ზღვასა და კავკასიონს შორის',
    },
    eraOrDomain: {
      en: '13th c. BCE – 4th c. CE',
      ka: 'ძვ. წ. XIII ს. – ახ. წ. IV ს.',
    },
    readingMinutes: 8,
    overview: {
      en: 'Before unified medieval Georgia emerged, two foundational kingdoms—western Colchis (Egrisi) along the Black Sea coast and eastern Kartli (Iberia) centered on Mtskheta—forged metallurgical networks, urban trade cities, and early civic institutions.',
      ka: 'ერთიანი შუა საუკუნეების საქართველოს ჩამოყალიბებამდე ორმა მთავარმა სამეფომ — დასავლეთში კოლხეთმა (ეგრისი) და აღმოსავლეთში ქართლმა (იბერია) — შექმნა განვითარებული მეტალურგია, სავაჭრო ქალაქები და სახელმწიფო ინსტიტუტები.',
    },
    keyConcepts: [
      {
        term: { en: 'Colchian Metallurgy & Trade', ka: 'კოლხური მეტალურგია და ვაჭრობა' },
        detail: {
          en: 'Renowned for bronze, iron, and gold craftsmanship—inspiring the Greek Argonauts myth and minting silver "Colchian Tetri" coins.',
          ka: 'ცნობილი იყო ბრინჯაოს, რკინისა და ოქროს დამუშავებით, რამაც არგონავტების მითსა და ვერცხლის „კოლხური თეთრის“ მოჭრას დაუდო სათავე.',
        },
      },
      {
        term: { en: 'Reforms of Pharnavaz I', ka: 'ფარნავაზ I-ის რეფორმები' },
        detail: {
          en: 'Organized Kartli into eight administrative regions (saeristavos), built Armaztsikhe, and is credited by chronicles with spreading the Georgian script.',
          ka: 'დაყო ქართლი რვა საერისთავოდ, გაამაგრა არმაზციხე და ქართული ქრონიკების მიხედვით განავრცო ქართული მწიგნობრობა.',
        },
      },
      {
        term: { en: 'Adoption of Christianity (c. 326–337 CE)', ka: 'ქრისტიანობის სახელმწიფო რელიგიად გამოცხადება' },
        detail: {
          en: 'Under King Mirian III and Queen Nana through Saint Nino’s mission, Kartli aligned culturally with the Mediterranean Christian world.',
          ka: 'მეფე მირიან III-ისა და დედოფალ ნანას დროს წმინდა ნინოს ქადაგებით ქართლი ქრისტიანულ ცივილიზაციას დაუკავშირდა.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Armazi Bilingual Stele & Hellenistic-Roman Contacts',
          ka: 'არმაზის ბილინგვა და ელინისტურ-რომაული კონტაქტები',
        },
        body: {
          en: 'Archaeological excavations at Armaziskhevi near Mtskheta uncovered Aramaic ("Armazian") and Greek inscriptions—showing that Iberia’s pitiakhsh officials participated in international diplomacy between Rome, Parthia, and Armenia.',
          ka: 'მცხეთასთან, არმაზისხევში აღმოჩენილი ბერძნულ-არამეული ბილინგვა ადასტურებს იბერიის პიტიახშთა აქტიურ დიპლომატიას რომსა და პართიას შორის.',
        },
      },
      {
        heading: {
          en: 'Colchis vs. Iberia: Geographic & Economic Contrast',
          ka: 'კოლხეთი და იბერია: გეოგრაფიული და ეკონომიკური განსხვავება',
        },
        body: {
          en: 'Colchis thrived on maritime Black Sea trade (Phasis, Dioscurias, Gyenos) and alluvial gold/linen exports, while Iberia controlled inland caravan passes through the Greater Caucasus (Darial Gorge) and terraced river agriculture along the Mtkvari.',
          ka: 'კოლხეთი ეყრდნობოდა შავი ზღვის საზღვაო ვაჭრობას (ფაზისი, დიოსკურია), ხოლო იბერია აკონტროლებდა დარიალის კავკასიურ უღელტეხილებსა და მტკვრის ხეობის მიწათმოქმედებას.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC exams frequently pair Pompey’s 65 BCE campaign (against King Artoces of Iberia) with contemporary Roman expansion, and test the difference between Diaokhi (southwest) and Kolkha (west) in Urartian inscriptions.',
      ka: 'NAEC-ის გამოცდებში ხშირად მოწმდება პომპეუსის ძვ. წ. 65 წლის ლაშქრობა (იბერიის მეფე არტაგის წინააღმდეგ), ასევე დიაოხისა და კოლხას ცნობები ურარტულ წყაროებში.',
    },
    timeline: [
      {
        id: 'colchis-bronze',
        year: { en: '13th–8th c. BCE', ka: 'ძვ. წ. XIII–VIII სს.' },
        title: { en: 'Rise of Diaokhi & Colchis (Kolkha)', ka: 'დიაოხისა და კოლხას აღმავლობა' },
        summary: {
          en: 'Early tribal confederations in southwestern and western Georgia mastered iron smelting and controlled highland trade routes.',
          ka: 'სამხრეთ-დასავლეთ და დასავლეთ საქართველოს ადრეული გაერთიანებები ფლობდნენ რკინის მეტალურგიასა და მთის სავაჭრო გზებს.',
        },
        keyFigures: { en: 'King Utupursi of Diaokhi', ka: 'დიაოხის მეფე უტუფურსი' },
        significance: {
          en: 'Marked the earliest recorded political formations of Proto-Georgian peoples in Urartian and Assyrian inscriptions.',
          ka: 'ასურულ და ურარტულ ლურსმულ წარწერებში დაფიქსირებული უძველესი ქართველური სახელმწიფოებრივი წარმონაქმნები.',
        },
      },
      {
        id: 'greek-colonies',
        year: { en: '6th c. BCE', ka: 'ძვ. წ. VI ს.' },
        title: { en: 'Black Sea Cities: Phasis & Dioscurias', ka: 'შავიზღვისპირა ქალაქები: ფაზისი და დიოსკურია' },
        summary: {
          en: 'Milesian Greek merchants established trading emporia along the Colchian coast, linking the Rioni river valley to Aegean commerce.',
          ka: 'მილეტელმა ბერძნებმა კოლხეთის სანაპიროზე სავაჭრო პუნქტები დააარსეს და რიონის ხეობა ეგეოსის ზღვასთან დააკავშირეს.',
        },
        keyFigures: { en: 'Colchian aristocracy & Ionian merchants', ka: 'კოლხი დიდებულები და იონიელი ვაჭრები' },
        significance: {
          en: 'Vani’s sanctuaries and goldwork show thriving synthesis between local Colchian nobility and Hellenistic culture.',
          ka: 'ვანის ნაქალაქარის ოქრომჭედლობა ადასტურებს ადგილობრივი კულტურისა და ელინისტური სამყაროს მჭიდრო ურთიერთობას.',
        },
      },
      {
        id: 'pharnavaz-reforms',
        year: { en: 'c. 299 BCE', ka: 'ძვ. წ. დაახლ. 299 წ.' },
        title: { en: 'Kingdom of Kartli (Iberia) under Pharnavaz I', ka: 'ქართლის სამეფო ფარნავაზ I-ის მმართველობით' },
        summary: {
          en: 'Pharnavaz unified eastern and western territories from Mtskheta, establishing hereditary eristavi governors and central royal administration.',
          ka: 'ფარნავაზმა მცხეთიდან გააერთიანა ქართლის მიწები, შექმნა საერისთავოების სისტემა და განამტკიცა სამეფო ხელისუფლება.',
        },
        keyFigures: { en: 'King Pharnavaz I, Kuji of Egrisi', ka: 'მეფე ფარნავაზ I, ეგრისის ერისთავი ქუჯი' },
        significance: {
          en: 'Laid the territorial and administrative blueprint of the Kingdom of Iberia for centuries.',
          ka: 'საუკუნეების განმავლობაში განსაზღვრა იბერიის სახელმწიფოებრივი და ტერიტორიული მოწყობა.',
        },
      },
      {
        id: 'christianization-kartli',
        year: { en: 'c. 326–337 CE', ka: 'ახ. წ. დაახლ. 326–337 წწ.' },
        title: { en: 'Christianity Adopted as State Religion', ka: 'ქრისტიანობის გამოცხადება სახელმწიფო რელიგიად' },
        summary: {
          en: 'Following Saint Nino’s ministry in Mtskheta, King Mirian III declared Christianity the official faith of Kartli.',
          ka: 'წმინდა ნინოს მცხეთაში ქადაგების შემდეგ მეფე მირიან III-მ ქრისტიანობა სახელმწიფო რელიგიად გამოაცხადა.',
        },
        keyFigures: { en: 'Saint Nino, King Mirian III, Queen Nana', ka: 'წმინდა ნინო, მეფე მირიანი, დედოფალი ნანა' },
        significance: {
          en: 'Sparked Georgian Christian literature, translating sacred texts and erecting landmark basilicas such as Svetitskhoveli.',
          ka: 'დასაბამი მისცა ქართულ ქრისტიანულ მწერლობას, თარგმანებსა და სვეტიცხოვლის ტაძრის მშენებლობას.',
        },
      },
    ],
  },
  {
    id: 'hist-golden-age',
    subjectId: 'history',
    title: {
      en: 'The Georgian Golden Age',
      ka: 'საქართველოს ოქროს ხანა',
    },
    subtitle: {
      en: 'Centralization, Didgori, and cultural flowering (11th–13th centuries)',
      ka: 'ცენტრალიზაცია, დიდგორი და კულტურული აღმავლობა (XI–XIII სს.)',
    },
    eraOrDomain: {
      en: '1089 – 1220s CE',
      ka: '1089 – 1220-იანი წწ.',
    },
    readingMinutes: 9,
    overview: {
      en: 'Beginning with David IV the Builder’s sweeping military and institutional reforms and reaching its zenith under Queen Tamar, the unified Kingdom of Georgia became a leading Caucasian power, center of philosophical learning at Gelati, and cradle of secular epic poetry.',
      ka: 'დავით IV აღმაშენებლის სამხედრო და ინსტიტუციური რეფორმებით დაწყებული და თამარ მეფის ეპოქაში მწვერვალს მიღწეული ერთიანი საქართველო იქცა კავკასიის წამყვან ძალად, გელათის აკადემიისა და საერო პოეზიის ცენტრად.',
    },
    keyConcepts: [
      {
        term: { en: 'Ruis-Urbnisi Church Council (1103)', ka: 'რუის-ურბნისის საეკლესიო კრება (1103)' },
        detail: {
          en: 'David IV removed corrupt nobles from high ecclesiastical posts and united crown and church administration through the office of Mtsignobartukhutsesi-Chkondideli.',
          ka: 'დავით IV-მ გაწმინდა ეკლესია უღირსი პირებისგან და გააერთიანა მწიგნობართუხუცეს-ჭყონდიდელის თანამდებობა.',
        },
      },
      {
        term: { en: 'Gelati Academy', ka: 'გელათის აკადემია' },
        detail: {
          en: 'Founded by David IV in 1106 as a "second Jerusalem and new Athens," attracting Neoplatonist scholars like Ioane Petritsi.',
          ka: 'დაარსდა დავით აღმაშენებლის მიერ 1106 წელს, როგორც „მეორე იერუსალიმი და ახალი ათენი“, იოანე პეტრიწის მსგავს მოაზროვნეთა ცენტრი.',
        },
      },
      {
        term: { en: 'Royal Council & Darbazi under Tamar', ka: 'დარბაზი და სახელმწიფო მმართველობა თამარის დროს' },
        detail: {
          en: 'Tamar balanced royal authority with aristocratic consultation, abolished the death penalty and mutilation, and fostered peace across Caucasian neighbors.',
          ka: 'თამარ მეფემ შეათავსა სამეფო ძალაუფლება დარბაზის კონსულტაციებთან, გააუქმა სიკვდილით დასჯა და ხელი შეუწყო კულტურულ აღორძინებას.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Military Reform & Kipchak Integration (1118)',
          ka: 'სამხედრო რეფორმა და ყივჩაღთა ჩამოსახლება (1118)',
        },
        body: {
          en: 'Rather than relying solely on disloyal feudal levies, David IV created a permanent royal guard (Monaspa) and resettled 40,000 Kipchak families, gaining an agile standing cavalry force that ceased paying Seljuk tribute.',
          ka: 'ურჩი ფეოდალური ლაშქრის ნაცვლად, დავით IV-მ ჩამოაყალიბა მუდმივი „მონასპა“ და გადმოასახლა 40 000 ყივჩაღი ოჯახი, რითაც შეწყვიტა სელჩუკთათვის ხარკის გადახდა.',
        },
      },
      {
        heading: {
          en: 'Qutlu Arslan’s "Karavi" Crisis (1184–1185)',
          ka: 'ყუთლუ-არსლანის დასის გამოსვლა (1184–1185)',
        },
        body: {
          en: 'Early in Queen Tamar’s reign, treasurer Qutlu Arslan demanded a legislative tent ("Karavi") to limit royal power. Tamar negotiated a compromise strengthening the aristocratic Darbazi council while keeping executive authority.',
          ka: 'თამარის გამეფებისთანავე ყუთლუ-არსლანის დასმა მოითხოვა „კარავის“ დაარსება სამეფო ხელისუფლების შესაზღუდად; თამარმა კომპრომისით გააფართოვა დარბაზის უფლებები.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC History tasks regularly compare David IV’s institutional centralization (Mtsignobartukhutsesi-Chkondideli, 1103) with Queen Tamar’s Shamkor (1195) and Basian (1202) victories and the 1204 founding of the Empire of Trebizond.',
      ka: 'NAEC-ის ტესტებში ხშირად მოწმდება დავით IV-ის რეფორმების თანმიმდევრობა (1103, 1106, 1118, 1121, 1122) და თამარ მეფის ბრძოლები (შამქორი 1195, ბასიანი 1202, ტრაპიზონი 1204).',
    },
    timeline: [
      {
        id: 'david-accession',
        year: { en: '1089', ka: '1089 წ.' },
        title: { en: 'Coronation of David IV the Builder', ka: 'დავით IV აღმაშენებლის გამეფება' },
        summary: {
          en: 'Ascending the throne at age 16 amid Seljuk raids, David reorganized the standing army, resettled Kipchak cavalry, and restored ruined towns.',
          ka: '16 წლის ასაკში ტახტზე ასულმა დავითმა შექმნა მუდმივი ჯარი, გადმოასახლა ყივჩაღები და აღადგინა დანგრეული ქალაქები.',
        },
        keyFigures: { en: 'King David IV, Giorgi of Chqondidi', ka: 'დავით IV აღმაშენებელი, გიორგი ჭყონდიდელი' },
        significance: {
          en: 'Transformed a fragmented kingdom into the strongest regional state between Anatolia and the Caspian Sea.',
          ka: 'დაქუცმაცებული სამეფო აქცია რეგიონის უძლიერეს ცენტრალიზებულ სახელმწიფოდ.',
        },
      },
      {
        id: 'battle-didgori',
        year: { en: 'August 12, 1121', ka: '1121 წლის 12 აგვისტო' },
        title: { en: 'The Battle of Didgori', ka: 'დიდგორის ბრძოლა' },
        summary: {
          en: 'Outnumbered Georgian forces used terrain mastery in the narrow Didgori valley to defeat the coalition led by Ilghazi, liberating Tbilisi in 1122.',
          ka: 'მცირერიცხოვანმა ქართულმა ლაშქარმა რელიეფის ოსტატური გამოყენებით დაამარცხა ილღაზის კოალიცია, რასაც 1122 წელს თბილისის გათავისუფლება მოჰყვა.',
        },
        keyFigures: { en: 'David IV, Demetre I, Ilghazi ibn Artuq', ka: 'დავით IV, დემეტრე I, ილღაზი' },
        significance: {
          en: 'Celebrated as "Dzlevai Sakvirveli" (Miraculous Victory), securing Tbilisi as Georgia’s enduring royal capital.',
          ka: '„ძლევაჲ საკვირველი“ — უზრუნველყო თბილისის სამეფო დედაქალაქად დაბრუნება.',
        },
      },
      {
        id: 'tamar-zenith',
        year: { en: '1184 – 1213', ka: '1184 – 1213 წწ.' },
        title: { en: 'Reign of Queen Tamar', ka: 'თამარ მეფის ეპოქა' },
        summary: {
          en: 'Georgia’s first woman monarch won decisive victories at Shamkor (1195) and Basian (1202) while sponsoring architecture at Vardzia and Rustaveli’s poetry.',
          ka: 'პირველმა ქალმა მონარქმა მოიგო შამქორისა (1195) და ბასიანის (1202) ბრძოლები; აშენდა ვარძია და შეიქმნა „ვეფხისტყაოსანი“.',
        },
        keyFigures: { en: 'Queen Tamar, Shota Rustaveli, Zakaria & Ivane Mkhargrdzeli', ka: 'თამარ მეფე, შოთა რუსთაველი, ზაქარია და ივანე მხარგრძელები' },
        significance: {
          en: 'Peak of medieval Georgian diplomacy, architectural synthesis, and humanist literature.',
          ka: 'შუა საუკუნეების ქართული დიპლომატიის, ხელოვნებისა და ჰუმანისტური აზროვნების მწვერვალი.',
        },
      },
      {
        id: 'mongol-shift',
        year: { en: '1220s – 1243', ka: '1220–1243 წწ.' },
        title: { en: 'Khwarazmian & Mongol Invasions', ka: 'ხვარაზმელთა და მონღოლთა შემოსევები' },
        summary: {
          en: 'Following Jalal al-Din’s siege of Tbilisi and Mongol expansion, Queen Rusudan concluded a vassalage treaty in 1243 ending the Golden Age.',
          ka: 'ჯალალედინის მიერ თბილისის აღებისა და მონღოლთა შემოსევების შემდეგ, 1243 წლის ზავით ოქროს ხანა დასრულდა.',
        },
        keyFigures: { en: 'Giorgi IV Lasha, Queen Rusudan', ka: 'გიორგი IV ლაშა, დედოფალი რუსუდანი' },
        significance: {
          en: 'Triggered long political fragmentation yet preserved Georgian monastic and literary traditions.',
          ka: 'გამოიწვია პოლიტიკური დაქუცმაცება, თუმცა ქართული კულტურული მემკვიდრეობა გადარჩა.',
        },
      },
    ],
  },
  {
    id: 'hist-modern-republic',
    subjectId: 'history',
    title: {
      en: 'Modern Awakening & First Republic',
      ka: 'ეროვნული გამოღვიძება და პირველი რესპუბლიკა',
    },
    subtitle: {
      en: 'From 19th-century civic renewal to the 1918 Democratic Republic',
      ka: 'XIX საუკუნის თერგდალეულებიდან 1918 წლის დემოკრატიულ რესპუბლიკამდე',
    },
    eraOrDomain: {
      en: '1783 – 1991 CE',
      ka: '1783 – 1991 წწ.',
    },
    readingMinutes: 8,
    overview: {
      en: 'After losing sovereignty to imperial Russia in the early 19th century, a new generation of Georgian writers and educators—the Tergdaleulni—revived civic literacy, laying the intellectual groundwork for the 1918 Democratic Republic of Georgia and its landmark 1921 Constitution.',
      ka: 'XIX საუკუნის დასაწყისში სახელმწიფოებრიობის დაკარგვის შემდეგ „თერგდალეულთა“ თაობამ აღადგინა ეროვნული განათლება და მოამზადა საფუძველი 1918 წლის პირველი დემოკრატიული რესპუბლიკისთვის.',
    },
    keyConcepts: [
      {
        term: { en: 'Society for the Spreading of Literacy (1879)', ka: 'წერა-კითხვის გამავრცელებელი საზოგადოება (1879)' },
        detail: {
          en: 'Led by Ilia Chavchavadze and Iakob Gogebashvili, this movement opened Georgian schools, preserved manuscripts, and published textbooks like "Deda Ena".',
          ka: 'ილია ჭავჭავაძისა და იაკობ გოგებაშვილის თაოსნობით გაიხსნა ქართული სკოლები და გამოიცა „დედა ენა“.',
        },
      },
      {
        term: { en: 'Act of Independence (May 26, 1918)', ka: 'დამოუკიდებლობის აქტი (1918 წლის 26 მაისი)' },
        detail: {
          en: 'Established a multi-party parliamentary democracy guaranteeing universal suffrage—including women’s right to vote and hold office.',
          ka: 'შეიქმნა მრავალპარტიული საპარლამენტო რესპუბლიკა, რომელმაც ქალებსაც მიანიჭა სრული საარჩევნო უფლება.',
        },
      },
      {
        term: { en: 'Tbilisi State University (1918)', ka: 'თბილისის სახელმწიფო უნივერსიტეტი (1918)' },
        detail: {
          en: 'Founded by Ivane Javakhishvili and fellow scholars as the first national university in the Caucasus.',
          ka: 'დაარსდა ივანე ჯავახიშვილისა და ქართველი მეცნიერების მიერ, როგორც პირველი ეროვნული უნივერსიტეტი კავკასიაში.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'The 1921 Constitution & Social-Legal Protections',
          ka: '1921 წლის კონსტიტუცია და სამართლებრივი გარანტიები',
        },
        body: {
          en: 'Adopted on February 21, 1921—just four days before the Red Army entered Tbilisi—the Constitution abolished the death penalty, protected minority cultural autonomy, and separated church and state.',
          ka: '1921 წლის 21 თებერვალს მიღებულმა კონსტიტუციამ გააუქმა სიკვდილით დასჯა, დაიცვა უმცირესობათა უფლებები და განამტკიცა საპარლამენტო რესპუბლიკა.',
        },
      },
      {
        heading: {
          en: '1832 Conspiracy & Civic Transition',
          ka: '1832 წლის შეთქმულება და თაობათა ცვლა',
        },
        body: {
          en: 'Whereas early 19th-century aristocrats sought royal restoration (1832 plot), the 1860s Tergdaleulni shifted toward public journalism, land banks, and mass literacy as lasting pillars of national survival.',
          ka: 'თუ 1832 წლის შეთქმულები მონარქიის აღდგენას ისახავდნენ მიზნად, 1860-იანი წლების თერგდალეულებმა ბრძოლა განათლებისა და პრესის გზით გააგრძელეს.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC exams heavily test the 1783 Treaty of Georgievsk vs. 1801 Manifesto, the 1918–1921 First Republic’s constitutional innovations, and 1924 August Uprising resistance.',
      ka: 'NAEC-ში ხშირია კითხვები 1783 წლის ტრაქტატისა და 1801 წლის მანიფესტის შესახებ, 1918–1921 წლების რესპუბლიკასა და 1924 წლის აჯანყებაზე.',
    },
    timeline: [
      {
        id: 'georgievsk-1783',
        year: { en: '1783 – 1801', ka: '1783 – 1801 წწ.' },
        title: { en: 'Treaty of Georgievsk & Imperial Annexation', ka: 'გეორგიევსკის ტრაქტატი და ანექსია' },
        summary: {
          en: 'King Erekle II sought a protectorate treaty in 1783, but in 1801 the Russian Empire unilaterally abolished the Kartli-Kakheti crown.',
          ka: '1783 წელს ერეკლე II-მ დადო ტრაქტატი, თუმცა 1801 წელს რუსეთის იმპერიამ ცალმხრივად გააუქმა ქართლ-კახეთის სამეფო.',
        },
        keyFigures: { en: 'King Erekle II, King Giorgi XII', ka: 'მეფე ერეკლე II, გიორგი XII' },
        significance: {
          en: 'Ended Bagrationi royal rule and sparked multiple 19th-century independence conspiracies.',
          ka: 'დასრულდა ბაგრატიონთა სამეფო მმართველობა და დაიწყო ეროვნულ-განმათავისუფლებელი მოძრაობა.',
        },
      },
      {
        id: 'tergdaleulni-1860s',
        year: { en: '1861 – 1907', ka: '1861 – 1907 წწ.' },
        title: { en: 'The Tergdaleulni Enlightenment', ka: 'თერგდალეულთა მოძრაობა' },
        summary: {
          en: 'University-educated reformers launched newspapers ("Sakartvelos Moambe", "Iveria"), modern banking, and public schools across Georgia.',
          ka: 'განათლებულმა რეფორმატორებმა დააარსეს ჟურნალ-გაზეთები („საქართველოს მოამბე“, „ივერია“) და საზოგადოებრივი სკოლები.',
        },
        keyFigures: { en: 'Ilia Chavchavadze, Akaki Tsereteli, Niko Nikoladze', ka: 'ილია ჭავჭავაძე, აკაკი წერეთელი, ნიკო ნიკოლაძე' },
        significance: {
          en: 'Forged modern civic national identity grounded in literacy, rule of law, and European constitutional thought.',
          ka: 'ჩამოაყალიბა თანამედროვე სამოქალაქო ცნობიერება განათლებასა და სამართლებრივ იდეებზე დაყრდნობით.',
        },
      },
      {
        id: 'first-republic-1918',
        year: { en: '1918 – 1921', ka: '1918 – 1921 წწ.' },
        title: { en: 'Democratic Republic of Georgia', ka: 'საქართველოს დემოკრატიული რესპუბლიკა' },
        summary: {
          en: 'Declared independence on May 26, 1918, adopted a progressive constitution in February 1921, and resisted Red Army invasion.',
          ka: '1918 წლის 26 მაისს გამოცხადდა დამოუკიდებლობა, ხოლო 1921 წლის თებერვალში მიიღეს პროგრესული კონსტიტუცია.',
        },
        keyFigures: { en: 'Noe Zhordania, Ivane Javakhishvili, Maro Makashvili', ka: 'ნოე ჟორდანია, ივანე ჯავახიშვილი, მარო მაყაშვილი' },
        significance: {
          en: 'Established Georgia’s modern parliamentary, judicial, and educational foundations despite Soviet occupation in 1921.',
          ka: 'შექმნა თანამედროვე საპარლამენტო და საგანმანათლებლო საფუძვლები 1921 წლის ოკუპაციამდე.',
        },
      },
      {
        id: 'restoration-1991',
        year: { en: 'April 9, 1991', ka: '1991 წლის 9 აპრილი' },
        title: { en: 'Restoration of Independence', ka: 'დამოუკიდებლობის აღდგენა' },
        summary: {
          en: 'Following the March 31 referendum, Georgia’s Supreme Council formally restored state independence based on the 1918 Act.',
          ka: '31 მარტის რეფერენდუმის საფუძველზე უზენაესმა საბჭომ აღადგინა სახელმწიფო დამოუკიდებლობა 1918 წლის აქტზე დაყრდნობით.',
        },
        keyFigures: { en: 'Merab Kostava, Zviad Gamsakhurdia', ka: 'მერაბ კოსტავა, ზვიად გამსახურდია' },
        significance: {
          en: 'Reopened Georgia’s path as a sovereign republic in the international community.',
          ka: 'დაიწყო საქართველოს, როგორც სუვერენული რესპუბლიკის თანამედროვე ისტორია.',
        },
      },
    ],
  },

  // ===================== MATHEMATICS =====================
  {
    id: 'math-quadratics',
    subjectId: 'math',
    title: {
      en: 'Quadratic Functions & Parabolas',
      ka: 'კვადრატული ფუნქციები და პარაბოლა',
    },
    subtitle: {
      en: 'How coefficients shape vertex position, symmetry, and real roots',
      ka: 'როგორ განსაზღვრავს კოეფიციენტები წვეროს, სიმეტრიას და ფესვებს',
    },
    eraOrDomain: {
      en: 'Algebra & Analytic Geometry',
      ka: 'ალგებრა და ანალიზური გეომეტრია',
    },
    readingMinutes: 8,
    overview: {
      en: 'Every quadratic function f(x) = ax² + bx + c traces a symmetric parabola. Adjust a, b, and c below to observe how the opening direction, axis of symmetry x = -b / (2a), and discriminant Δ = b² - 4ac move in real time.',
      ka: 'ყოველი კვადრატული ფუნქცია f(x) = ax² + bx + c ქმნის სიმეტრიულ პარაბოლას. შეცვალე a, b და c პარამეტრები, რათა რეალურ დროში ნახო წვეროსა და დისკრიმინანტის Δ = b² - 4ac ცვლილება.',
    },
    keyConcepts: [
      {
        term: { en: 'Leading Coefficient (a)', ka: 'უფროსი კოეფიციენტი (a)' },
        detail: {
          en: 'When a > 0 the parabola opens upward (minimum at vertex); when a < 0 it opens downward (maximum at vertex).',
          ka: 'როცა a > 0, პარაბოლის შტოები მიმართულია ზევით (მინიმუმი წვეროში); როცა a < 0 — ქვევით (მაქსიმუმი წვეროში).',
        },
      },
      {
        term: { en: 'Discriminant (Δ = b² - 4ac)', ka: 'დისკრიმინანტი (Δ = b² - 4ac)' },
        detail: {
          en: 'Δ > 0 gives 2 real x-intercepts, Δ = 0 gives 1 tangent root at the vertex, and Δ < 0 yields no real x-intercepts.',
          ka: 'Δ > 0 იძლევა 2 ნამდვილ ფესვს, Δ = 0 — 1 ფესვს (მხები წვეროში), ხოლო Δ < 0 ნიშნავს, რომ ნამდვილი ფესვები არ არის.',
        },
      },
      {
        term: { en: 'Vieta’s Formulas', ka: 'ვიეტის თეორემა' },
        detail: {
          en: 'For roots x₁, x₂ of ax² + bx + c = 0: x₁ + x₂ = -b/a and x₁ · x₂ = c/a.',
          ka: 'ax² + bx + c = 0 განტოლების ფესვებისთვის: x₁ + x₂ = -b/a და x₁ · x₂ = c/a.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Quadratic Inequalities by Interval Method',
          ka: 'კვადრატული უტოლობები ინტერვალთა მეთოდით',
        },
        body: {
          en: 'Find roots x₁ ≤ x₂, sketch the parabola sign (+ or -), and read the interval directly: for a > 0, ax² + bx + c ≤ 0 holds on [x₁, x₂].',
          ka: 'იპოვე ფესვები x₁ ≤ x₂, დაადგინე პარაბოლის ნიშანი და ამოიკითხე შუალედი: როცა a > 0, ax² + bx + c ≤ 0 სრულდება [x₁; x₂] სეგმენტზე.',
        },
        highlight: 'x₁ + x₂ = -b/a  ·  x₁·x₂ = c/a',
      },
      {
        heading: {
          en: 'Parameter Problems (Zero / One / Two Roots)',
          ka: 'პარამეტრიანი ამოცანები',
        },
        body: {
          en: 'Whenever a problem asks "for which values of k does the parabola stay strictly above the x-axis?", check BOTH a > 0 AND Δ < 0 simultaneously.',
          ka: 'როცა პირობა ითხოვს, რომ პარაბოლა მთლიანად Ox ღერძის ზემოთ მდებარეობდეს, აუცილებლად შეამოწმე ორივე პირობა: a > 0 და Δ < 0.',
        },
      },
    ],
    naecFocus: {
      en: 'In NAEC Mathematics open-ended tasks, parameter problems (using Δ = 0 or Δ < 0) and Vieta symmetric expressions like x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ appear almost every year.',
      ka: 'NAEC-ის ღია ამოცანებში თითქმის ყოველ წელს გვხვდება პარამეტრიანი კვადრატული განტოლებები და ვიეტის ფორმულებით x₁² + x₂² გამოსახულებების გამოთვლა.',
    },
    mathModel: {
      kind: 'quadratic',
      formulaLabel: 'f(x) = ax² + bx + c',
      workedSteps: [
        {
          stepNumber: 1,
          title: { en: 'Identify coefficients & opening direction', ka: 'კოეფიციენტებისა და მიმართულების განსაზღვრა' },
          expression: 'f(x) = ax² + bx + c  (a ≠ 0)',
          explanation: {
            en: 'First confirm a ≠ 0. Its sign sets concavity while |a| controls how narrow or wide the parabola appears.',
            ka: 'დარწმუნდი, რომ a ≠ 0. მისი ნიშანი განსაზღვრავს შტოების მიმართულებას, ხოლო |a| — პარაბოლის სიგანეს.',
          },
        },
        {
          stepNumber: 2,
          title: { en: 'Locate the axis of symmetry and vertex', ka: 'სიმეტრიის ღერძისა და წვეროს პოვნა' },
          expression: 'h = -b / (2a),   k = f(h)',
          explanation: {
            en: 'Because the derivative f′(x) = 2ax + b vanishes at the turning point, x = -b/(2a) is always the symmetry line.',
            ka: 'რადგან წარმოებული f′(x) = 2ax + b ნულდება ექსტრემუმის წერტილში, x = -b/(2a) ყოველთვის სიმეტრიის ღერძია.',
          },
        },
        {
          stepNumber: 3,
          title: { en: 'Evaluate the discriminant', ka: 'დისკრიმინანტის გამოთვლა' },
          expression: 'Δ = b² - 4ac',
          explanation: {
            en: 'Check Δ before solving for roots to know immediately whether the curve crosses, touches, or misses the x-axis.',
            ka: 'გამოთვალე Δ, რათა წინასწარ იცოდე, კვეთს, ეხება თუ არ კვეთს გრაფიკი Ox ღერძს.',
          },
        },
        {
          stepNumber: 4,
          title: { en: 'Compute roots with the quadratic formula', ka: 'ფესვების პოვნა ფორმულით' },
          expression: 'x = (-b ± √Δ) / (2a)',
          explanation: {
            en: 'Notice that the two roots sit symmetrically ±√Δ / (2a) units to the left and right of the vertex x = h.',
            ka: 'ორივე ფესვი სიმეტრიულადაა განლაგებული წვეროს x = h კოორდინატიდან ±√Δ / (2a) მანძილზე.',
          },
        },
      ],
    },
  },
  {
    id: 'math-trigonometry',
    subjectId: 'math',
    title: {
      en: 'Trigonometric Waves & Periodicity',
      ka: 'ტრიგონომეტრიული ტალღები და პერიოდულობა',
    },
    subtitle: {
      en: 'Amplitude, angular frequency, and phase shift in harmonic motion',
      ka: 'ამპლიტუდა, სიხშირე და ფაზური წანაცვლება ჰარმონიულ რხევაში',
    },
    eraOrDomain: {
      en: 'Trigonometry & Wave Analysis',
      ka: 'ტრიგონომეტრია და ტალღების ანალიზი',
    },
    readingMinutes: 8,
    overview: {
      en: 'Just as ocean waves ("Talga") rise and fall rhythmically, sine functions model periodic phenomena—from acoustic vibrations to alternating current. Adjust amplitude A, frequency ω, and phase shift φ to see how the wave transforms.',
      ka: 'როგორც ზღვის ტალღები ირხევა რიტმულად, სინუსის ფუნქცია აღწერს პერიოდულ პროცესებს — ბგერიდან ცვლად დენამდე. შეცვალე ამპლიტუდა A, სიხშირე ω და ფაზა φ ტალღის ტრანსფორმაციის სანახავად.',
    },
    keyConcepts: [
      {
        term: { en: 'Amplitude (|A|)', ka: 'ამპლიტუდა (|A|)' },
        detail: {
          en: 'Half the vertical distance between crest and trough; scales maximum height from the midline.',
          ka: 'მაქსიმალური გადახრა წონასწორობის ხაზიდან; განსაზღვრავს ტალღის სიმაღლეს.',
        },
      },
      {
        term: { en: 'Period (T = 2π / |ω|)', ka: 'პერიოდი (T = 2π / |ω|)' },
        detail: {
          en: 'Horizontal length of one full oscillation cycle. Increasing ω compresses more waves into the same interval.',
          ka: 'ერთი სრული რხევის ჰორიზონტალური სიგრძე. ω-ს გაზრდა ამცირებს პერიოდს.',
        },
      },
      {
        term: { en: 'Pythagorean Identity', ka: 'ძირითადი ტრიგონომეტრიული იგივეობა' },
        detail: {
          en: 'For every angle θ on the unit circle, sin²(θ) + cos²(θ) = 1.',
          ka: 'ერთეულოვან წრეწირზე ნებისმიერი θ კუთხისთვის სრულდება: sin²(θ) + cos²(θ) = 1.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Essential Double-Angle & Reduction Identities',
          ka: 'ორმაგი კუთხისა და დაყვანის ფორმულები',
        },
        body: {
          en: 'Memorize sin(2α) = 2·sin(α)·cos(α) and cos(2α) = cos²(α) - sin²(α) = 1 - 2·sin²(α). Always check quadrant signs before taking square roots!',
          ka: 'დაიმახსოვრე: sin(2α) = 2·sin(α)·cos(α) და cos(2α) = cos²(α) - sin²(α). ფესვის ამოღებისას ყოველთვის შეამოწმე მეოთხედის ნიშანი!',
        },
        highlight: 'sin²α + cos²α = 1  ·  sin(2α) = 2sinα·cosα',
      },
      {
        heading: {
          en: 'Quadrant Sign Rule (ASTC)',
          ka: 'მეოთხედების ნიშნების წესი',
        },
        body: {
          en: 'Quadrant I: all positive; Quadrant II (π/2 to π): sin > 0, cos < 0; Quadrant III: tan > 0; Quadrant IV: cos > 0.',
          ka: 'I მეოთხედში ყველა დადებითია; II-ში sin > 0 და cos < 0; III-ში tan > 0; IV-ში cos > 0.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Math frequently combines sin²α + cos²α = 1 with quadrant constraints (e.g., finding cos α given sin α in QII) and Law of Cosines geometry problems.',
      ka: 'NAEC-ის ტესტებში ხშირია მეოთხედის მიხედვით cos α-ს პოვნა მოცემული sin α-დან, ასევე კოსინუსების თეორემა გეომეტრიაში.',
    },
    mathModel: {
      kind: 'wave',
      formulaLabel: 'y = A · sin(ωx + φ)',
      workedSteps: [
        {
          stepNumber: 1,
          title: { en: 'Read amplitude from |A|', ka: 'ამპლიტუდის წაკითხვა |A|-დან' },
          expression: 'Range = [-|A|, +|A|]',
          explanation: {
            en: 'Since sin(θ) stays strictly between -1 and 1, multiplying by A stretches peaks to ±|A|.',
            ka: 'რადგან sin(θ) მოთავსებულია [-1, 1] შუალედში, A-ზე გამრავლება მნიშვნელობათა სიმრავლეს [-|A|, |A|]-მდე ზრდის.',
          },
        },
        {
          stepNumber: 2,
          title: { en: 'Calculate wave period', ka: 'ტალღის პერიოდის გამოთვლა' },
          expression: 'T = 2π / |ω|',
          explanation: {
            en: 'The standard sine wave repeats every 2π radians; frequency ω completes ω cycles per 2π interval.',
            ka: 'სტანდარტული სინუსოიდა მეორდება ყოველ 2π რადიანში; ω სიხშირე კი 2π მონაკვეთში ω სრულ ციკლს ასრულებს.',
          },
        },
        {
          stepNumber: 3,
          title: { en: 'Determine horizontal phase shift', ka: 'ფაზური წანაცვლების პოვნა' },
          expression: 'ωx + φ = 0  ⇒  x_shift = -φ / ω',
          explanation: {
            en: 'Positive φ shifts the wave to the left by φ/ω units; negative φ shifts it to the right.',
            ka: 'დადებითი φ ტალღას გადაადგილებს მარცხნივ φ/ω-ით, უარყოფითი φ კი — მარჯვნივ.',
          },
        },
        {
          stepNumber: 4,
          title: { en: 'Convert between degrees and radians', ka: 'გრადუსებსა და რადიანებს შორის გადაყვანა' },
          expression: 'θ_rad = θ_deg × (π / 180)',
          explanation: {
            en: 'For example, 90° = π/2 rad gives sin(π/2) = 1 (wave crest), and 180° = π rad gives sin(π) = 0.',
            ka: 'მაგალითად, 90° = π/2 რადიანი გვაძლევს sin(π/2) = 1-ს, ხოლო 180° = π რადიანი — sin(π) = 0-ს.',
          },
        },
      ],
    },
  },
  {
    id: 'math-derivatives',
    subjectId: 'math',
    title: {
      en: 'Derivatives, Geometry & Progressions',
      ka: 'წარმოებული, გეომეტრია და პროგრესიები',
    },
    subtitle: {
      en: 'Instantaneous rate of change, tangent slopes, and progression formulas',
      ka: 'მყისიერი ცვლილების სიჩქარე, მხების დახრა და პროგრესიის ფორმულები',
    },
    eraOrDomain: {
      en: 'Calculus & Pre-University Core',
      ka: 'ანალიზი და საგამოცდო ბირთვი',
    },
    readingMinutes: 9,
    overview: {
      en: 'The derivative f′(x₀) measures the exact slope of the tangent line touching y = f(x) at x = x₀. Slide x₀ along f(x) = 0.25x³ - kx to watch where the curve climbs, flattens at critical points (f′ = 0), or descends—and review core NAEC progression and geometry theorems below.',
      ka: 'წარმოებული f′(x₀) ზომავს y = f(x) მრუდისადმი x₀ წერტილში გავლებული მხების დახრის კუთხის ტანგენსს. გადააადგილე x₀ წერტილი და გაიმეორე პროგრესიებისა და გეომეტრიის საგამოცდო თეორემები.',
    },
    keyConcepts: [
      {
        term: { en: 'Power Rule', ka: 'ხარისხოვანი ფუნქციის გაწარმოება' },
        detail: {
          en: 'For f(x) = c·xⁿ, the derivative is f′(x) = c·n·xⁿ⁻¹.',
          ka: 'f(x) = c·xⁿ ფუნქციის წარმოებულია f′(x) = c·n·xⁿ⁻¹.',
        },
      },
      {
        term: { en: 'Arithmetic & Geometric Sums', ka: 'პროგრესიის ჯამის ფორმულები' },
        detail: {
          en: 'Arithmetic: Sₙ = (a₁ + aₙ)·n / 2. Geometric (q ≠ 1): Sₙ = b₁(qⁿ - 1)/(q - 1).',
          ka: 'არითმეტიკული: Sₙ = (a₁ + aₙ)·n / 2. გეომეტრიული (q ≠ 1): Sₙ = b₁(qⁿ - 1)/(q - 1).',
        },
      },
      {
        term: { en: 'Sign of Derivative', ka: 'წარმოებულის ნიშანი' },
        detail: {
          en: 'f′(x) > 0 means f(x) is increasing; f′(x) < 0 means f(x) is decreasing.',
          ka: 'თუ f′(x) > 0, ფუნქცია იზრდება; თუ f′(x) < 0 — ფუნქცია კლებულობს.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'High-Yield Plane & Solid Geometry Formulas',
          ka: 'პლანიმეტრიისა და სტერეომეტრიის ფორმულები',
        },
        body: {
          en: 'Right triangle median to hypotenuse: m_c = c/2. Cylinder total area: 2πr(r + h); Volume: πr²h. Sphere volume: (4/3)πr³.',
          ka: 'მართკუთხა სამკუთხედის მედიანა ჰიპოტენუზაზე: m_c = c/2. ცილინდრის სრული ზედაპირი: 2πr(r + h); მოცულობა: πr²h.',
        },
        highlight: 'm_c = c/2  ·  S_cyl = 2πr(r + h)',
      },
      {
        heading: {
          en: 'Logarithm Domain Trap',
          ka: 'ლოგარითმის განსაზღვრის არის წესი',
        },
        body: {
          en: 'Before solving log_a(f(x)) = b, always write f(x) > 0, a > 0, a ≠ 1. Extraneous roots that make the argument negative must be discarded!',
          ka: 'ლოგარითმული განტოლების ამოხსნამდე აუცილებლად დაწერე არგუმენტი > 0; უარყოფითი არგუმენტის მომცემი ფესვები უნდა გამოირიცხოს!',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Math awards step-by-step partial credit on open-ended problems—always state domain restrictions (x > 0 for logs/roots) and show substitution steps clearly.',
      ka: 'NAEC-ის ღია ამოცანებში ქულები ნაბიჯ-ნაბიჯ იწერება — აუცილებლად მიუთითე განსაზღვრის არე და ამოხსნის შუალედური ბიჯები.',
    },
    mathModel: {
      kind: 'derivative',
      formulaLabel: 'f(x) = 0.25x³ - k·x',
      workedSteps: [
        {
          stepNumber: 1,
          title: { en: 'Differentiate term by term', ka: 'წევრობრივი გაწარმოება' },
          expression: 'f′(x) = 0.75x² - k',
          explanation: {
            en: 'Apply the power rule to 0.25x³ (3 × 0.25x² = 0.75x²) and to -k·x (-k).',
            ka: 'გამოიყენე ხარისხის წესი: (0.25x³)′ = 0.75x² და (-k·x)′ = -k.',
          },
        },
        {
          stepNumber: 2,
          title: { en: 'Evaluate slope at chosen x₀', ka: 'დახრის გამოთვლა x₀ წერტილში' },
          expression: 'm = f′(x₀) = 0.75x₀² - k',
          explanation: {
            en: 'This single number m is the slope of the tangent line passing through (x₀, f(x₀)).',
            ka: 'მიღებული რიცხვი m წარმოადგენს (x₀, f(x₀)) წერტილში გავლებული მხების დახრას.',
          },
        },
        {
          stepNumber: 3,
          title: { en: 'Write the tangent line equation', ka: 'მხების განტოლების შედგენა' },
          expression: 'y - f(x₀) = m(x - x₀)',
          explanation: {
            en: 'Point-slope form gives the exact linear approximation of the curve near x₀.',
            ka: 'წერტილზე გამავალი წრფის ფორმულა იძლევა მრუდის საუკეთესო წრფივ მიახლოებას x₀-ის მიდამოში.',
          },
        },
        {
          stepNumber: 4,
          title: { en: 'Find horizontal tangents', ka: 'ჰორიზონტალური მხებების პოვნა' },
          expression: '0.75x² - k = 0  ⇒  x = ±√(k / 0.75)',
          explanation: {
            en: 'When k > 0, the cubic curve has two turning points (one local maximum, one local minimum).',
            ka: 'როცა k > 0, კუბურ მრუდს აქვს ორი ექსტრემუმის წერტილი (ერთი მაქსიმუმი და ერთი მინიმუმი).',
          },
        },
      ],
    },
  },

  // ===================== GEORGIAN LITERATURE =====================
  {
    id: 'lit-rustaveli',
    subjectId: 'literature',
    title: {
      en: 'Shota Rustaveli — The Knight in the Panther’s Skin',
      ka: 'შოთა რუსთაველი — „ვეფხისტყაოსანი“',
    },
    subtitle: {
      en: 'Renaissance humanism, friendship, and 16-syllable Shairi verse',
      ka: 'რენესანსული ჰუმანიზმი, მეგობრობა და თექვსმეტმარცვლიანი შაირი',
    },
    eraOrDomain: {
      en: 'Late 12th – Early 13th Century',
      ka: 'XII საუკუნის დასასრული',
    },
    readingMinutes: 8,
    overview: {
      en: 'Composed at the height of Queen Tamar’s reign, Shota Rustaveli’s epic poem celebrates selfless friendship (dzmoboloba), intellectual courage, and equality of noble hearts across Arabia and India—synthesizing Christian ethics, Neoplatonic philosophy, and chivalric romance.',
      ka: 'თამარ მეფის ეპოქაში შექმნილი პოემა განადიდებს ძმობას, თავგანწირვას, გონიერებასა და სიყვარულს; იგი აერთიანებს ქრისტიანულ ეთიკას, ნეოპლატონურ ფილოსოფიასა და რაინდულ რომანს.',
    },
    keyConcepts: [
      {
        term: { en: 'Shairi (16-Syllable Quatrain)', ka: 'თექვსმეტმარცვლიანი შაირი' },
        detail: {
          en: 'Each stanza has four rhyming lines (a-a-a-a) of 16 syllables split either evenly (4+4 | 4+4, Magali Shairi) or asymmetrically (5+3 | 5+3, Dabali Shairi).',
          ka: 'თითოეული სტროფი ოთხტაეპიანია (a-a-a-a), 16-მარცვლიანი და იყოფა მაღალ (4+4 | 4+4) ან დაბალ (5+3 | 5+3) შაირად.',
        },
      },
      {
        term: { en: 'Mijuroba (Elevated Love)', ka: 'მიჯნურობა' },
        detail: {
          en: 'Rustaveli distinguishes noble, steadfast spiritual devotion from fleeting physical passion—calling true love an ascent of the soul.',
          ka: 'რუსთაველი ასხვავებს ამაღლებულ, ერთგულ სულიერ სიყვარულს („პირველი მიჯნურობა“) წარმავალი ვნებისგან.',
        },
      },
      {
        term: { en: 'Solidarity of Three Heroes', ka: 'სამი გმირის ძმობა' },
        detail: {
          en: 'Avtandil (Arabia), Tariel (India), and Pridon (Mulgazanzar) overcome despair only through mutual trust and strategic intellect.',
          ka: 'ავთანდილი, ტარიელი და ფრიდონი ერთიანი ძალით, ნდობითა და გონიერებით ამარცხებენ ბოროტებას.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Character Contrast: Avtandil vs. Tariel',
          ka: 'ხასიათთა პარალელი: ავთანდილი და ტარიელი',
        },
        body: {
          en: 'Tariel symbolizes volcanic passion overwhelmed by grief after losing Nestan-Darejan; Avtandil complements him with calm strategic intellect, diplomacy, and resilience—showing that heart and mind need each other.',
          ka: 'ტარიელი ემოციური, ვნებიანი გმირია, ხოლო ავთანდილი — გონიერი, გაწონასწორებული და დიპლომატიური; პოემა გვიჩვენებს გრძნობისა და გონების ჰარმონიას.',
        },
      },
      {
        heading: {
          en: 'NAEC Text Editing & Grammar Essentials',
          ka: 'NAEC ტექსტის რედაქტირების მთავარი წესები',
        },
        body: {
          en: 'Remember: after "ყველა" or "ბევრი", nouns take singular number ("ყველა მოსწავლემ"); watch classic spelling pairs like "შეურაცხყოფა" and "თუმცაღა"; set off parenthetical phrases ("რა თქმა უნდა") with commas.',
          ka: 'გაითვალისწინე NAEC-ის წესები: „ყველა/ბევრი“ სიტყვების შემდეგ სახელი მხოლობითშია („ყველა მოსწავლემ“), სწორია „შეურაცხყოფა“, ხოლო ჩართული („რა თქმა უნდა“) მძიმეებით გამოიყოფა.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Georgian prompts frequently feature Avtandil’s Testament, King Rostevan’s coronation of Tinatin, and comparative essays on friendship vs. civic duty.',
      ka: 'NAEC-ის თემებსა და გააზრების დავალებებში ხშირად გვხვდება ავთანდილის ანდერძი, თინათინის გამეფება და მეგობრობისა და მოვალეობის საკითხები.',
    },
    passages: [
      {
        id: 'rustaveli-prologue',
        title: { en: 'Prologue — Equality & Light', ka: 'პროლოგი — თანასწორობა და სინათლე' },
        originalKa:
          'ლეკვი ლომისა სწორია, ძუ იყოს, თუნდა ხვადია.\nრასაცა გასცემ შენია, რაც არა — დაკარგულია!',
        translationEn:
          'A lion’s cub is equal to a lion, be it female or male.\nWhat you give away is yours; what you withhold is lost!',
        meterOrForm: { en: '16-syllable Shairi (a-a-a-a)', ka: '16-მარცვლიანი შაირი' },
        analysis: {
          en: 'In the first couplet (from King Rostevan’s coronation of Tinatin), Rustaveli affirms gender equality in leadership; the second encapsulates his humanist ethos of generosity.',
          ka: 'პირველი ფრაზა (როსტევანის მიერ თინათინის გამეფებიდან) ამკვიდრებს ქალისა და მამაკაცის თანასწორობას, ხოლო მეორე აყალიბებს ქველმოქმედების ფილოსოფიას.',
        },
      },
      {
        id: 'rustaveli-avtandil',
        title: { en: 'Avtandil’s Testament — Truth & Courage', ka: 'ავთანდილის ანდერძი — სიმართლე და სიმტკიცე' },
        originalKa:
          'კაცმან საქმე მოიგვაროს, ვეჭვ, ჭირსა არ დაემალოს;\nსიცრუე და ორპირობა ავნებს ხორცსა, მერმე სულსა.',
        translationEn:
          'Let a person confront hardship rather than hide from trial;\nFalsehood and duplicity harm the body first, and then the soul.',
        meterOrForm: { en: 'Aphoristic Quatrain', ka: 'აფორიზმული სტროფი' },
        analysis: {
          en: 'Avtandil frames moral integrity as practical wisdom: deception fractures both earthly action and inner harmony.',
          ka: 'ავთანდილი ზნეობრივ სიმართლეს წარმოაჩენს როგორც ცხოვრებისეულ სიბრძნეს, რომელიც ერთნაირად იცავს სულსაც და სხეულსაც.',
        },
      },
    ],
  },
  {
    id: 'lit-chavchavadze',
    subjectId: 'literature',
    title: {
      en: 'Ilia Chavchavadze & Social Realism',
      ka: 'ილია ჭავჭავაძე და XIX საუკუნის რეალიზმი',
    },
    subtitle: {
      en: 'Satire, civic conscience, and the triad of Language, Homeland, Faith',
      ka: 'სატირა, სამოქალაქო სინდისი და „ენა, მამული, სარწმუნოება“',
    },
    eraOrDomain: {
      en: '1857 – 1907 · Critical Realism',
      ka: '1857 – 1907 · კრიტიკული რეალიზმი',
    },
    readingMinutes: 7,
    overview: {
      en: 'Widely revered as the "Uncrowned King" of 19th-century Georgia, Ilia Chavchavadze turned literature into a mirror for society—challenging feudal complacency in "Is a Human a Man?!" while articulating a forward-looking civic ethic in "Letters of a Traveler".',
      ka: 'XIX საუკუნის საქართველოს „უგვირგვინო მეფემ“ ილია ჭავჭავაძემ ლიტერატურა საზოგადოების სარკედ აქცია — ამხილა ფეოდალური სიზარმაცე („კაცია-ადამიანი?!“) და ჩამოაყალიბა ეროვნული თვითშეგნება („მგზავრის წერილები“).',
    },
    keyConcepts: [
      {
        term: { en: 'Luarsab Tatkaridze Archetype', ka: 'ლუარსაბ თათქარიძის სახე' },
        detail: {
          en: 'In "Is a Human a Man?!", Luarsab embodies inert aristocratic vanity—living solely for food and sleep while neglecting mind and duty.',
          ka: '„კაცია-ადამიანში?!“ ლუარსაბი განასახიერებს უმოქმედო ფეოდალურ ამპარტავნებას, რომელიც მხოლოდ ჭამასა და ძილში ხარჯავს სიცოცხლეს.',
        },
      },
      {
        term: { en: 'Symbolism of River Terek & Mt. Kazbek', ka: 'თერგისა და მყინვარწვერის სიმბოლიკა' },
        detail: {
          en: 'In "Letters of a Traveler", the cold, motionless peak represents passive detachment, whereas the roaring Terek symbolizes restless movement and social action.',
          ka: '„მგზავრის წერილებში“ უძრავი მყინვარწვერი პასიური განმარტოების სიმბოლოა, ხოლო მღელვარე თერგი — მოძრაობისა და ბრძოლის.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Lelt Ghunia & Popular Memory',
          ka: 'ლელთ ღუნია და ხალხური სიბრძნე',
        },
        body: {
          en: 'Lelt Ghunia’s dialogue ("We used to belong to ourselves") links Georgia’s past independence with the duty of educated youth—proving civic insight exists outside elite salons.',
          ka: 'ლელთ ღუნიას ეპიზოდი („ჩვენი თავი ჩვენადვე გვეყუდნეს“) აჩვენებს, რომ ეროვნული თავისუფლების წყურვილი ცოცხალია უბრალო ხალხში.',
        },
      },
      {
        heading: {
          en: 'Moral Choice in "Otaraant Widow"',
          ka: 'ზნეობრივი დილემა „ოთარაანთ ქვრივში“',
        },
        body: {
          en: 'Ilia’s later novella explores social alienation ("broken bridge") between landowners and peasants through Giorgi and Kesaria, balancing dignity and tragedy.',
          ka: '„ოთარაანთ ქვრივი“ გვიხატავს „ჩატეხილ ხიდს“ თავადაზნაურობასა და გლეხობას შორის და ზნეობრივ სიმტკიცეს.',
        },
      },
    ],
    naecFocus: {
      en: 'Expect NAEC analytical essays and reading tasks on Ilia’s metaphors (Terek vs. Kazbek, "broken bridge") and Luarsab’s ironic characterization.',
      ka: 'NAEC-ის ესეებსა და გააზრების ბლოკში ხშირია თერგისა და მყინვარწვერის, „ჩატეხილი ხიდისა“ და ლუარსაბის სატირის ანალიზი.',
    },
    passages: [
      {
        id: 'ilia-motion',
        title: { en: 'From "Letters of a Traveler" — Movement as Life', ka: '„მგზავრის წერილები“ — მოძრაობა და სიცოცხლე' },
        originalKa:
          'მოძრაობა და მარტო მოძრაობა არის, ჩემო თერგო, ქვეყნის ღონისა და სიცოცხლის მიმცემი!',
        translationEn:
          'Movement, and movement alone, my Terek, is what gives strength and life to a nation!',
        meterOrForm: { en: 'Philosophical Prose Essay', ka: 'პუბლიცისტური და ფილოსოფიური პროზა' },
        analysis: {
          en: 'Addressing the River Terek directly, Ilia rejects nostalgic stagnation and calls on educated youth to enter public life with active labor.',
          ka: 'თერგისადმი მიმართვით ილია უარყოფს პასიურ უმოძრაობას და განათლებულ თაობას საზოგადოებრივი შრომისკენ მოუწოდებს.',
        },
      },
      {
        id: 'ilia-human',
        title: { en: 'From "Is a Human a Man?!" — The Mirror of Conscience', ka: '„კაცია-ადამიანი?!“ — სიმართლის სარკე' },
        originalKa:
          'მოყვარეს პირში უძრახე, მტერს პირს უკანაო, — ამბობს ძველი ქართული ანდაზა.',
        translationEn:
          'Speak truth to a friend’s face, and behind an enemy’s back—says the old Georgian proverb.',
        meterOrForm: { en: 'Satirical Novella', ka: 'სატირული მოთხრობა' },
        analysis: {
          en: 'Ilia defends harsh self-criticism as an act of love: concealing social decay behind flattery only deepens stagnation.',
          ka: 'ილია მკაცრ თვითკრიტიკას სიყვარულის გამოვლინებად მიიჩნევს: ნაკლის დამალვა საზოგადოებას უფრო ასუსტებს.',
        },
      },
    ],
  },
  {
    id: 'lit-vazha-galaktion',
    subjectId: 'literature',
    title: {
      en: 'Vazha-Pshavela & Galaktion Tabidze',
      ka: 'ვაჟა-ფშაველა და გალაკტიონ ტაბიძე',
    },
    subtitle: {
      en: 'Mountain conscience vs. law, and the musicality of Georgian symbolism',
      ka: 'მთის სინდისი თემის წინააღმდეგ და ქართული სიმბოლიზმის მუსიკა',
    },
    eraOrDomain: {
      en: '1888 – 1959 · Mountain Epic & Modernism',
      ka: '1888 – 1959 · ეპოსი და მოდერნიზმი',
    },
    readingMinutes: 8,
    overview: {
      en: 'Vazha-Pshavela elevated Pshav-Khevsureti mountain traditions into universal moral philosophy—asking in "Aluda Ketelauri" and "Host and Guest" when personal conscience transcends rigid tribal custom. Decades later, Galaktion Tabidze revolutionized Georgian lyricism through musical cadence and symbolist imagery.',
      ka: 'ვაჟა-ფშაველამ ფშავ-ხევსურული ყოფა ზოგადსაკაცობრიო ფილოსოფიად აქცია („ალუდა ქეთელაური“, „სტუმარ-მასპინძელი“). მოგვიანებით გალაკტიონ ტაბიძემ ქართულ პოეზიაში სიმბოლიზმის უბადლო მუსიკალურობა დაამკვიდრა.',
    },
    keyConcepts: [
      {
        term: { en: 'Individual Conscience vs. Custom (Temi)', ka: 'პიროვნება და თემი' },
        detail: {
          en: 'Aluda refuses to sever the slain Mutsal’s right hand after recognizing his nobility, placing universal humanity above inherited vendetta.',
          ka: 'ალუდა უარს ამბობს მუცალის მარჯვენის მოჭრაზე მისი ვაჟკაცობის აღიარებით და ადამიანობას თემის კანონზე მაღლა აყენებს.',
        },
      },
      {
        term: { en: 'Hospitality as Sacred Duty', ka: 'სტუმარმასპინძლობის წმინდა კანონი' },
        detail: {
          en: 'In "Host and Guest", Joqola protects his blood-enemy Zviadauri simply because he crossed his threshold as a guest.',
          ka: '„სტუმარ-მასპინძელში“ ჯოყოლა იცავს სისხლის მტერ ზვიადაურს, რადგან იგი მისი სტუმარია.',
        },
      },
      {
        term: { en: 'Galaktion’s Symbolist Musicality', ka: 'გალაკტიონის სიმბოლისტური მუსიკა' },
        detail: {
          en: 'Works like "The Wind Blows" and "Blue Horses" rely on refrain, alliteration, and atmospheric color rather than rigid narrative.',
          ka: 'ლექსები „ქარი ქრის“ და „ლურჯა ცხენები“ ეფუძნება რეფრენს, ალიტერაციასა და ემოციურ რიტმს.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Aghaza’s Moral Courage in "Host and Guest"',
          ka: 'აღაზას ზნეობრივი სიმაღლე',
        },
        body: {
          en: 'Even after Zviadauri is killed, Joqola’s wife Aghaza weeps for him out of human compassion—showing that empathy bridges enemy communities.',
          ka: 'ზვიადაურის დაღუპვის შემდეგ აღაზა დაიტირებს მტერს, რითაც ვაჟა გვიჩვენებს, რომ ადამიანური თანაგრძნობა სისხლის მტრობაზე ძლიერია.',
        },
      },
      {
        heading: {
          en: 'Alliteration & Acoustic Devices in Galaktion',
          ka: 'ბგერწერა და ალიტერაცია გალაკტიონთან',
        },
        body: {
          en: 'When analyzing modernist poetry on NAEC, identify repeated consonant clusters ("ქ-რ" in "ქარი ქრის"), anaphora, and chromatic symbols (blue, snow, twilight).',
          ka: 'NAEC-ის პოეზიის ანალიზში ყურადღება გაამახვილე ბგერწერაზე („ქ-რ“), ანაფორაზე და ფერადოვან სიმბოლოებზე (ლურჯი, თოვლი).',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Georgian tests compare individual vs. community ethics in Vazha’s poems and test stylistic figures (alliteration, metaphor, epiphora/anaphora) in Galaktion’s lyrics.',
      ka: 'NAEC-ის ტესტები ამოწმებს პიროვნებისა და თემის კონფლიქტს ვაჟას პოემებში და მხატვრულ ხერხებს გალაკტიონის ლირიკაში.',
    },
    passages: [
      {
        id: 'vazha-aluda',
        title: { en: 'Vazha-Pshavela — Respecting a Worthy Adversary', ka: 'ვაჟა-ფშაველა — ღირსეული მოწინააღმდეგის დაფასება' },
        originalKa:
          'მარჯვენას არ სჭრის მუცალსა, იტყოდა: „ცოდვა არიო,\nვაჟკაცსა ვაჟკაცობაზედ ხელი არ შეეშალოსო!“',
        translationEn:
          'He does not cut off Mutsal’s right hand, saying: "It is a sin—\na brave man’s honor must not be violated!"',
        meterOrForm: { en: 'Mountain Epic Poem', ka: 'პოემა (მთის ეპოსი)' },
        analysis: {
          en: 'Aluda’s inner transformation marks the birth of universal moral empathy inside a strict highland honor code.',
          ka: 'ალუდას შინაგანი ფერისცვალება წარმოაჩენს ადამიანური თანაგრძნობის გამარჯვებას მკაცრ ტრადიციულ წესზე.',
        },
      },
      {
        id: 'galaktion-wind',
        title: { en: 'Galaktion Tabidze — "The Wind Blows"', ka: 'გალაკტიონ ტაბიძე — „ქარი ქრის“' },
        originalKa:
          'ქარი ქრის, ქარი ქრის, ქარი ქრის,\nფოთლები მიჰქრიან ქარდაქარ...',
        translationEn:
          'The wind blows, the wind blows, the wind blows,\nthe leaves sweep away on the wind...',
        meterOrForm: { en: 'Symbolist Lyric · Anaphoric Refrain', ka: 'სიმბოლისტური ლირიკა · რეფრენი' },
        analysis: {
          en: 'Through triple repetition ("ქარი ქრის") and crisp consonant flow, Galaktion turns autumn wind into an auditory echo of longing and passing time.',
          ka: 'სამმაგი გამეორებითა და ბგერწერით გალაკტიონი შემოდგომის ქარს დროის სვლისა და მონატრების ცოცხალ მუსიკად აქცევს.',
        },
      },
    ],
  },
  ...HISTORY_EXPANSION_TOPICS,
  ...HAGIOGRAPHY_AND_GRAMMAR_TOPICS,
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // History (6)
  {
    id: 'q-hist-1',
    subjectId: 'history',
    topicId: 'hist-colchis-iberia',
    prompt: {
      en: 'Which reform is traditionally credited to King Pharnavaz I of Kartli (Iberia) around 299 BCE?',
      ka: 'რომელი რეფორმა უკავშირდება ქართლის მეფე ფარნავაზ I-ს (ძვ. წ. დაახლ. 299 წ.)?',
    },
    options: [
      { en: 'Dividing Kartli into eight saeristavos and centralizing administration', ka: 'ქართლის დაყოფა რვა საერისთავოდ და ცენტრალიზებული მმართველობა' },
      { en: 'Signing the Treaty of Georgievsk', ka: 'გეორგიევსკის ტრაქტატის გაფორმება' },
      { en: 'Founding Gelati Academy near Kutaisi', ka: 'გელათის აკადემიის დაარსება ქუთაისთან' },
      { en: 'Establishing Tbilisi State University', ka: 'თბილისის სახელმწიფო უნივერსიტეტის დაარსება' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pharnavaz I unified Kartli from Mtskheta, created eight administrative regions (saeristavos), and is credited by chronicles with spreading the Georgian script.',
      ka: 'ფარნავაზ I-მა მცხეთიდან გააერთიანა ქართლი, შექმნა რვა საერისთავო და გაავრცელა ქართული მწიგნობრობა.',
    },
  },
  {
    id: 'q-hist-2',
    subjectId: 'history',
    topicId: 'hist-colchis-iberia',
    prompt: {
      en: 'What silver coinage minted in ancient western Georgia reflected thriving Black Sea trade?',
      ka: 'რომელი ვერცხლის მონეტები იჭრებოდა ძველ დასავლეთ საქართველოში განვითარებული ვაჭრობის ნიშნად?',
    },
    options: [
      { en: 'Didgori Dinar', ka: 'დიდგორის დინარი' },
      { en: 'Colchian Tetri', ka: 'კოლხური თეთრი' },
      { en: 'Iberian Aureus', ka: 'იბერიული აურეუსი' },
      { en: 'Abazi Rubles', ka: 'აბაზი რუბლი' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Colchian Tetri silver coins circulated widely from the 6th–4th centuries BCE across Colchis and Black Sea coastal cities like Phasis.',
      ka: 'კოლხური თეთრი ძვ. წ. VI–IV საუკუნეებიდან ფართოდ მიმოიქცეოდა კოლხეთსა და შავიზღვისპირა ქალაქებში.',
    },
  },
  {
    id: 'q-hist-3',
    subjectId: 'history',
    topicId: 'hist-golden-age',
    prompt: {
      en: 'Why was the Battle of Didgori (August 12, 1121) a turning point in the Georgian Golden Age?',
      ka: 'რატომ იქცა დიდგორის ბრძოლა (1121 წლის 12 აგვისტო) გარდამტეხ მოვლენად ოქროს ხანაში?',
    },
    options: [
      { en: 'It resulted in the Treaty of Georgievsk', ka: 'მას მოჰყვა გეორგიევსკის ტრაქტატის დადება' },
      { en: 'It broke Seljuk coalition power and led directly to liberating Tbilisi in 1122', ka: 'დაამარცხა სელჩუკთა კოალიცია და 1122 წელს თბილისის გათავისუფლებას დაუდო სათავე' },
      { en: 'It opened the first Georgian printing press', ka: 'გახსნა პირველი ქართული სტამბა' },
      { en: 'It ended the Mongol vassalage treaty', ka: 'დაასრულა მონღოლთა ბატონობა' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'David IV’s decisive victory at Didgori enabled Georgia to reclaim Tbilisi in 1122 and establish it as the permanent royal capital.',
      ka: 'დავით IV-ის გამარჯვებამ დიდგორზე შესაძლებელი გახადა 1122 წელს თბილისის დაბრუნება და სამეფო დედაქალაქად ქცევა.',
    },
  },
  {
    id: 'q-hist-4',
    subjectId: 'history',
    topicId: 'hist-golden-age',
    prompt: {
      en: 'Which educational center founded by David IV in 1106 was praised as a "new Athens"?',
      ka: 'რომელი საგანმანათლებლო ცენტრი დააარსა დავით IV-მ 1106 წელს, როგორც „ახალი ათენი“?',
    },
    options: [
      { en: 'Vardzia Monastery', ka: 'ვარძიის მონასტერი' },
      { en: 'Alaverdi Cathedral', ka: 'ალავერდის ტაძარი' },
      { en: 'Gelati Academy', ka: 'გელათის აკადემია' },
      { en: 'Gremi Citadel', ka: 'გრემის ციტადელი' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Gelati Academy brought together scholars such as Ioane Petritsi for philosophy, astronomy, rhetoric, and translation.',
      ka: 'გელათის აკადემიაში მოღვაწეობდნენ იოანე პეტრიწი და სხვა მოაზროვნეები ფილოსოფიისა და მეცნიერების დარგებში.',
    },
  },
  {
    id: 'q-hist-5',
    subjectId: 'history',
    topicId: 'hist-modern-republic',
    prompt: {
      en: 'Who were the "Tergdaleulni" in 19th-century Georgian history?',
      ka: 'ვინ იყვნენ „თერგდალეულები“ XIX საუკუნის საქართველოს ისტორიაში?',
    },
    options: [
      { en: 'A medieval royal cavalry regiment', ka: 'შუა საუკუნეების სამეფო კავალერია' },
      { en: 'University-educated reformers led by Ilia Chavchavadze who championed literacy and civic renewal', ka: 'ილია ჭავჭავაძის თაოსნობით განათლებული რეფორმატორები, რომლებმაც წერა-კითხვის გავრცელება დაიწყეს' },
      { en: 'Greek merchants in ancient Phasis', ka: 'ძველი ფაზისის ბერძენი ვაჭრები' },
      { en: 'Architects of ancient Armaztsikhe', ka: 'არმაზციხის არქიტექტორები' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Named after crossing the River Terek for higher education, the Tergdaleulni built modern Georgian journalism, schools, and civic institutions.',
      ka: 'თერგგადალახული განათლებული ახალგაზრდების თაობამ ჩამოაყალიბა ქართული პრესა, სკოლები და სამოქადო ინსტიტუტები.',
    },
  },
  {
    id: 'q-hist-6',
    subjectId: 'history',
    topicId: 'hist-modern-republic',
    prompt: {
      en: 'On what date did the Democratic Republic of Georgia declare independence?',
      ka: 'როდის გამოცხადდა საქართველოს დემოკრატიული რესპუბლიკის დამოუკიდებლობა?',
    },
    options: [
      { en: 'May 26, 1918', ka: '1918 წლის 26 მაისი' },
      { en: 'August 12, 1121', ka: '1121 წლის 12 აგვისტო' },
      { en: 'February 25, 1921', ka: '1921 წლის 25 თებერვალი' },
      { en: 'November 14, 1783', ka: '1783 წლის 14 ნოემბერი' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'On May 26, 1918, Georgia adopted its Act of Independence, establishing a parliamentary democracy with universal suffrage.',
      ka: '1918 წლის 26 მაისს მიიღეს დამოუკიდებლობის აქტი და დაფუძნდა საპარლამენტო დემოკრატია.',
    },
  },

  // Mathematics (6)
  {
    id: 'q-math-1',
    subjectId: 'math',
    topicId: 'math-quadratics',
    prompt: {
      en: 'For f(x) = 2x² - 8x + 6, what is the x-coordinate of the parabola’s vertex?',
      ka: 'რას უდრის f(x) = 2x² - 8x + 6 პარაბოლის წვეროს x კოორდინატი?',
    },
    options: [
      { en: 'x = -2', ka: 'x = -2' },
      { en: 'x = 2', ka: 'x = 2' },
      { en: 'x = 4', ka: 'x = 4' },
      { en: 'x = 1', ka: 'x = 1' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Using h = -b / (2a), we get h = -(-8) / (2 × 2) = 8 / 4 = 2.',
      ka: 'ფორმულით h = -b / (2a) მივიღებთ: h = -(-8) / (2 × 2) = 8 / 4 = 2.',
    },
  },
  {
    id: 'q-math-2',
    subjectId: 'math',
    topicId: 'math-quadratics',
    prompt: {
      en: 'If a quadratic equation has discriminant Δ = b² - 4ac = 0, how many real solutions does it have?',
      ka: 'თუ კვადრატული განტოლების დისკრიმინანტი Δ = b² - 4ac = 0, რამდენი ნამდვილი ფესვი აქვს მას?',
    },
    options: [
      { en: 'Zero real solutions', ka: 'არცერთი ნამდვილი ფესვი' },
      { en: 'Exactly one repeated real root (vertex touches the x-axis)', ka: 'ზუსტად ერთი ფესვი (წვერო ეხება Ox ღერძს)' },
      { en: 'Two distinct real roots', ka: 'ორი განსხვავებული ნამდვილი ფესვი' },
      { en: 'Infinitely many solutions', ka: 'უსასრულოდ ბევრი ამონახსნი' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'When Δ = 0, √Δ = 0, so both branches of (-b ± √Δ)/(2a) collapse into the single root x = -b/(2a).',
      ka: 'როცა Δ = 0, √Δ = 0 და ორივე ფესვი ემთხვევა ერთმანეთს წერტილში x = -b/(2a).',
    },
  },
  {
    id: 'q-math-3',
    subjectId: 'math',
    topicId: 'math-trigonometry',
    prompt: {
      en: 'What is the period T of the wave y = 3·sin(2x + π/4)?',
      ka: 'რას უდრის y = 3·sin(2x + π/4) ტალღის პერიოდი T?',
    },
    options: [
      { en: 'T = 2π', ka: 'T = 2π' },
      { en: 'T = π', ka: 'T = π' },
      { en: 'T = 4π', ka: 'T = 4π' },
      { en: 'T = π / 2', ka: 'T = π / 2' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The period is T = 2π / |ω|. Here ω = 2, so T = 2π / 2 = π.',
      ka: 'პერიოდი გამოითვლება ფორმულით T = 2π / |ω|. რადგან ω = 2, მივიღებთ T = 2π / 2 = π.',
    },
  },
  {
    id: 'q-math-4',
    subjectId: 'math',
    topicId: 'math-trigonometry',
    prompt: {
      en: 'Which value equals sin(π / 6) (30°)?',
      ka: 'რას უდრის sin(π / 6) (ანუ sin 30°)?',
    },
    options: [
      { en: '1 / 2', ka: '1 / 2' },
      { en: '√2 / 2', ka: '√2 / 2' },
      { en: '√3 / 2', ka: '√3 / 2' },
      { en: '1', ka: '1' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In a 30°-60°-90° right triangle, the side opposite 30° is half the hypotenuse, so sin(π/6) = 1/2.',
      ka: 'მართკუთხა სამკუთხედში 30°-იანი კუთხის მოპირდაპირე კათეტი ჰიპოტენუზის ნახევარია, ამიტომ sin(π/6) = 1/2.',
    },
  },
  {
    id: 'q-math-5',
    subjectId: 'math',
    topicId: 'math-derivatives',
    prompt: {
      en: 'What is the derivative f′(x) of f(x) = x³ - 6x + 5?',
      ka: 'რას უდრის f(x) = x³ - 6x + 5 ფუნქციის წარმოებული f′(x)?',
    },
    options: [
      { en: 'f′(x) = 3x² - 6', ka: 'f′(x) = 3x² - 6' },
      { en: 'f′(x) = x² - 6', ka: 'f′(x) = x² - 6' },
      { en: 'f′(x) = 3x² + 5', ka: 'f′(x) = 3x² + 5' },
      { en: 'f′(x) = 3x³ - 6x', ka: 'f′(x) = 3x³ - 6x' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'By the power rule, (x³)′ = 3x², (-6x)′ = -6, and the constant (5)′ = 0, giving 3x² - 6.',
      ka: 'ხარისხის წესით (x³)′ = 3x², (-6x)′ = -6, ხოლო მუდმივას წარმოებული 0-ია.',
    },
  },
  {
    id: 'q-math-6',
    subjectId: 'math',
    topicId: 'math-derivatives',
    prompt: {
      en: 'If f′(x₀) = 0 and f′ changes sign from positive to negative around x₀, what occurs at x₀?',
      ka: 'თუ f′(x₀) = 0 და x₀-ზე გადასვლისას წარმოებული ნიშანს იცვლის დადებითიდან უარყოფითზე, რა ხდება x₀ წერტილში?',
    },
    options: [
      { en: 'A vertical asymptote', ka: 'ვერტიკალური ასიმპტოტა' },
      { en: 'A local minimum', ka: 'ლოკალური მინიმუმი' },
      { en: 'A local maximum', ka: 'ლოკალური მაქსიმუმი' },
      { en: 'The slope becomes infinite', ka: 'დახრა ხდება უსასრულო' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Rising before x₀ (f′ > 0) and falling after x₀ (f′ < 0) means the tangent flattens at a local peak (maximum).',
      ka: 'როცა ფუნქცია ჯერ იზრდება (f′ > 0) და შემდეგ კლებულობს (f′ < 0), x₀ წერტილში ლოკალური მაქსიმუმია.',
    },
  },

  // Georgian Literature (6)
  {
    id: 'q-lit-1',
    subjectId: 'literature',
    topicId: 'lit-rustaveli',
    prompt: {
      en: 'How many syllables does a traditional Shairi line in "The Knight in the Panther’s Skin" have?',
      ka: 'რამდენმარცვლიანია ტრადიციული შაირის თითოეული ტაეპი „ვეფხისტყაოსანში“?',
    },
    options: [
      { en: '12 syllables', ka: '12 მარცვალი' },
      { en: '14 syllables', ka: '14 მარცვალი' },
      { en: '16 syllables', ka: '16 მარცვალი' },
      { en: '20 syllables', ka: '20 მარცვალი' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Shairi consists of 16-syllable lines arranged in a-a-a-a rhyming quatrains, divided into either 4+4|4+4 (Magali) or 5+3|5+3 (Dabali).',
      ka: 'შაირი 16-მარცვლიანი ოთხტაეპიანი სტროფია (a-a-a-a რითმით), მაღალი ან დაბალი განაწილებით.',
    },
  },
  {
    id: 'q-lit-2',
    subjectId: 'literature',
    topicId: 'lit-rustaveli',
    prompt: {
      en: 'What core idea does Rustaveli’s line "What you give away is yours; what you withhold is lost" express?',
      ka: 'რა ძირითად იდეას გამოხატავს რუსთაველის აფორიზმი: „რასაცა გასცემ შენია, რაც არა — დაკარგულია“?',
    },
    options: [
      { en: 'Hoarding wealth ensures security', ka: 'სიმდიდრის დაგროვება უსაფრთხოების გარანტიაა' },
      { en: 'True value lies in generosity and selfless service to others', ka: 'ჭეშმარიტი ღირებულება ქველმოქმედებასა და სხვისთვის გაცემაშია' },
      { en: 'Silence is preferable to poetry', ka: 'დუმილი პოეზიაზე მაღლა დგას' },
      { en: 'Isolation is the highest virtue', ka: 'განმარტოება უმაღლესი სიკეთეა' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Rustaveli’s humanist worldview, generosity enriches both the community and the giver’s enduring moral legacy.',
      ka: 'რუსთაველის ჰუმანიზმში ქველმოქმედება და სიკეთის გაცემა აძლიერებს როგორც საზოგადოებას, ისე თავად ადამიანის სულს.',
    },
  },
  {
    id: 'q-lit-3',
    subjectId: 'literature',
    topicId: 'lit-chavchavadze',
    prompt: {
      en: 'In Ilia Chavchavadze’s "Letters of a Traveler", what does the roaring River Terek symbolize?',
      ka: 'რას განასახიერებს მდინარე თერგი ილია ჭავჭავაძის „მგზავრის წერილებში“?',
    },
    options: [
      { en: 'Passive stillness and detachment from society', ka: 'პასიურ უძრაობას და საზოგადოებისგან განდგომას' },
      { en: 'Active movement, social struggle, and life-giving civic energy', ka: 'მოძრაობას, ბრძოლასა და საზოგადოებრივ სიცოცხლეს' },
      { en: 'Feudal luxury and gluttony', ka: 'ფეოდალურ ფუფუნებას' },
      { en: 'Ancient Colchian gold', ka: 'ძველ კოლხურ ოქროს' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Ilia contrasts the motionless snow-capped Kazbek peak with the restless River Terek, calling active movement the source of national vitality.',
      ka: 'ილია უძრავ მყინვარწვერს უპირისპირებს მღელვარე თერგს, როგორც სიცოცხლისა და მოქმედების სიმბოლოს.',
    },
  },
  {
    id: 'q-lit-4',
    subjectId: 'literature',
    topicId: 'lit-chavchavadze',
    prompt: {
      en: 'Which character in "Is a Human a Man?!" embodies idle, self-satisfied aristocratic stagnation?',
      ka: 'რომელი პერსონაჟი განასახიერებს უმოქმედო ფეოდალურ სიზარმაცეს მოთხრობაში „კაცია-ადამიანი?!“?',
    },
    options: [
      { en: 'Luarsab Tatkaridze', ka: 'ლუარსაბ თათქარიძე' },
      { en: 'Avtandil', ka: 'ავთანდილი' },
      { en: 'Aluda Ketelauri', ka: 'ალუდა ქეთელაური' },
      { en: 'Joqola', ka: 'ჯოყოლა' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Luarsab Tatkaridze spends his days arguing over food and napping, serving as Ilia’s sharp satire against moral and intellectual inertia.',
      ka: 'ლუარსაბ თათქარიძე დროს მხოლოდ ჭამასა და ძილში კარგავს, რითაც ილია საზოგადოებრივ უმოქმედობას ამხელს.',
    },
  },
  {
    id: 'q-lit-5',
    subjectId: 'literature',
    topicId: 'lit-vazha-galaktion',
    prompt: {
      en: 'Why does Aluda Ketelauri refuse to cut off Mutsal’s right hand in Vazha-Pshavela’s poem?',
      ka: 'რატომ არ მოაჭრა ალუდა ქეთელაურმა მუცალს მარჯვენა ხელი ვაჟა-ფშაველას პოემაში?',
    },
    options: [
      { en: 'He ran out of time before nightfall', ka: 'დაღამებამდე დრო არ ეყო' },
      { en: 'He recognized Mutsal’s bravery and chose human conscience over tribal custom', ka: 'მან დააფასა მუცალის ვაჟკაცობა და ადამიანური სინდისი თემის ადათზე მაღლა დააყენა' },
      { en: 'Mutsal escaped unharmed', ka: 'მუცალი უვნებლად გაიქცა' },
      { en: 'The village council forbade it beforehand', ka: 'თემმა წინასწარ აუკრძალა' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Aluda honors Mutsal’s courage and refuses the vendetta ritual, marking the central moral conflict between conscience and community law.',
      ka: 'ალუდამ პატივი სცა მუცალის გმირობას, რითაც გამოიკვეთა პიროვნული სინდისისა და თემის კანონის დაპირისპირება.',
    },
  },
  {
    id: 'q-lit-6',
    subjectId: 'literature',
    topicId: 'lit-vazha-galaktion',
    prompt: {
      en: 'Which literary movement and poetic quality define Galaktion Tabidze’s "The Wind Blows" and "Blue Horses"?',
      ka: 'რომელი მიმდინარეობა და პოეტური თვისება ახასიათებს გალაკტიონ ტაბიძის ლექსებს „ქარი ქრის“ და „ლურჯა ცხენები“?',
    },
    options: [
      { en: 'Symbolism and extraordinary musicality of sound and refrain', ka: 'სიმბოლიზმი და ბგერწერითი მუსიკალურობა' },
      { en: '12th-century heroic prose chronicle', ka: 'XII საუკუნის საისტორიო პროზა' },
      { en: '19th-century didactic fable', ka: 'XIX საუკუნის დიდაქტიკური იგავი' },
      { en: 'Strict geometric treatise', ka: 'გეომეტრიული ტრაქტატი' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Galaktion fused Georgian symbolist imagery with hypnotic musical cadence, refrain, and emotional atmosphere.',
      ka: 'გალაკტიონმა ქართულ სიმბოლიზმს მიანიჭა განსაკუთრებული მუსიკალური რიტმი, რეფრენი და ბგერწერა.',
    },
  },
  ...EXPANSION_QUIZ_QUESTIONS,
];
