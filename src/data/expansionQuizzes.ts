import type { NaecQuestion, QuizQuestion } from '../types/talga';

export const EXPANSION_QUIZ_QUESTIONS: QuizQuestion[] = [
  // ===================== HISTORY: ANCIENT CIVILIZATIONS (4) =====================
  {
    id: 'q-hist-anc-1',
    subjectId: 'history',
    topicId: 'hist-ancient-civilizations',
    prompt: {
      en: 'Which pair correctly matches a Bronze Age civilization with its preserved diplomatic or legal landmark?',
      ka: 'რომელი წყვილი ასახავს სწორად ძველ ცივილიზაციასა და მის უმნიშვნელოვანეს წერილობით ძეგლს?',
    },
    options: [
      { en: 'Babylon — Code of Hammurabi; Egypt & Hittites — Treaty of Kadesh (1259 BCE)', ka: 'ბაბილონი — ხამურაბის კანონები; ეგვიპტე და ხეთები — კადეშის ზავი (ძვ. წ. 1259)' },
      { en: 'Phoenicia — Twelve Tables; Athens — Behistun Inscription', ka: 'ფინიკია — XII ტაბულის კანონები; ათენი — ბეჰისთუნის წარწერა' },
      { en: 'Sumer — Edict of Milan; Sparta — Cyrus Cylinder', ka: 'შუმერი — მილანის ედიქტი; სპარტა — კიროსის ცილინდრი' },
      { en: 'Assyria — Parthenon; Colchis — Code of Justinian', ka: 'ასურეთი — პართენონი; კოლხეთი — იუსტინიანეს კოდექსი' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Hammurabi inscribed Babylon’s 282 laws (~1750 BCE), while Ramesses II of Egypt and Hattusili III signed history’s oldest surviving peace treaty at Kadesh in 1259 BCE.',
      ka: 'ხამურაბიმ შექმნა ბაბილონის 282-მუხლიანი კანონები, ხოლო რამსეს II-მ და ხათუსილი III-მ 1259 წელს დადეს უძველესი წერილობითი კადეშის ზავი.',
    },
  },
  {
    id: 'q-hist-anc-2',
    subjectId: 'history',
    topicId: 'hist-ancient-civilizations',
    prompt: {
      en: 'Which Greek city-state reform replaced aristocratic clan tribes with 10 territorial phylai and introduced ostracism in 508 BCE?',
      ka: 'რომელ ბერძენ რეფორმატორს უკავშირდება ძვ. წ. 508 წელს 10 ტერიტორიული ფილის შექმნა და ოსტრაკიზმის შემოღება ათენში?',
    },
    options: [
      { en: 'Lycurgus of Sparta', ka: 'სპარტელი ლიკურგე' },
      { en: 'Cleisthenes of Athens', ka: 'ათენელი კლისთენე' },
      { en: 'Draco of Athens', ka: 'ათენელი დრაკონი' },
      { en: 'Leonidas I', ka: 'ლეონიდას I' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Cleisthenes broke clan oligarchy in 508 BCE by dividing Attica into 10 territorial phylai and creating ostracism to guard democracy against tyranny.',
      ka: 'კლისთენემ ძვ. წ. 508 წელს ატიკა 10 ტერიტორიულ ერთეულად (ფილედ) დაყო და ტირანიისგან დასაცავად ოსტრაკიზმი შემოიღო.',
    },
  },
  {
    id: 'q-hist-anc-3',
    subjectId: 'history',
    topicId: 'hist-ancient-civilizations',
    prompt: {
      en: 'During the Greco-Persian Wars, in which 480 BCE naval battle did Themistocles decisively defeat Xerxes I’s fleet?',
      ka: 'ბერძენ-სპარსელთა ომების დროს, ძვ. წ. 480 წლის რომელ საზღვაო ბრძოლაში დაამარცხა თემისტოკლემ ქსერქსეს ფლოტი?',
    },
    options: [
      { en: 'Battle of Marathon', ka: 'მარათონის ბრძოლაში' },
      { en: 'Battle of Salamis', ka: 'სალამინის ბრძოლაში' },
      { en: 'Battle of Chaeronea', ka: 'ქერონეას ბრძოლაში' },
      { en: 'Battle of Cannae', ka: 'კანეს ბრძოლაში' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'At Salamis (480 BCE), agile Greek triremes lured Xerxes’ large fleet into narrow straits and shattered Persian naval supremacy.',
      ka: 'სალამინის ვიწრო სრუტეში თემისტოკლეს მსუბუქმა ტრირემებმა გაანადგურეს სპარსელთა მძიმე ფლოტი.',
    },
  },
  {
    id: 'q-hist-anc-4',
    subjectId: 'history',
    topicId: 'hist-ancient-civilizations',
    prompt: {
      en: 'Which two ancient Georgian political formations appear repeatedly in 11th–8th century BCE Assyrian and Urartian inscriptions?',
      ka: 'რომელი ორი უძველესი ქართული პოლიტიკური გაერთიანება იხსენიება ძვ. წ. XI–VIII საუკუნეების ასურულ და ურარტულ წარწერებში?',
    },
    options: [
      { en: 'Lazika and Tao-Klarjeti', ka: 'ლაზიკა და ტაო-კლარჯეთი' },
      { en: 'Diaokhi and Kolkha (Qulha)', ka: 'დიაოხი და კოლხა' },
      { en: 'Kakheti and Hereti', ka: 'კახეთი და ჰერეთი' },
      { en: 'Kartli-Kakheti and Imereti', ka: 'ქართლ-კახეთი და იმერეთი' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Assyrian kings (Tiglath-Pileser I) and Urartian kings (Menua, Argishti I, Sarduri II) recorded campaigns against northern neighbor Diaokhi and wealthy Kolkha.',
      ka: 'ასურეთისა და ურარტუს მეფეთა ლურსმულ წარწერებში დადასტურებულია ძლიერი გაერთიანებები დიაოხი (დაიაენი) და კოლხა.',
    },
  },

  // ===================== HISTORY: ACHAEMENID & SASANIAN IRAN (4) =====================
  {
    id: 'q-hist-iran-1',
    subjectId: 'history',
    topicId: 'hist-iran-empires',
    prompt: {
      en: 'Which Achaemenid king divided the empire into 20 satrapies, built Persepolis, and carved the trilingual Behistun inscription?',
      ka: 'აქემენიანთა რომელმა მეფემ დაყო იმპერია 20 სატრაპიად, ააშენა პერსეპოლისი და ამოკვეთა ბეჰისთუნის წარწერა?',
    },
    options: [
      { en: 'Cyrus II', ka: 'კიროს II-მ' },
      { en: 'Darius I', ka: 'დარიოს I-მა' },
      { en: 'Cambyses II', ka: 'კამბიზ II-მ' },
      { en: 'Ardashir I', ka: 'არდაშირ I-მა' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Darius I (522–486 BCE) standardized taxes across 20 satrapies, minted gold Darics, built the Royal Road, and commissioned Behistun.',
      ka: 'დარიოს I-მა ჩამოაყალიბა სატრაპიული მმართველობა, მოჭრა ოქროს დარიკი და დატოვა ბეჰისთუნის სამენოვანი წარწერა.',
    },
  },
  {
    id: 'q-hist-iran-2',
    subjectId: 'history',
    topicId: 'hist-iran-empires',
    prompt: {
      en: 'According to Herodotus, how did Colchis relate to the Achaemenid Persian Empire under Darius I?',
      ka: 'ჰეროდოტეს ცნობით, როგორი ურთიერთობა ჰქონდა კოლხეთს აქემენიანთა სპარსეთთან დარიოს I-ის დროს?',
    },
    options: [
      { en: 'Colchis sent voluntary five-year gifts of 100 boys and 100 girls rather than fixed satrapy taxes', ka: 'კოლხეთი ხუთ წელიწადში ერთხელ „ნებაყოფლობით ძღვენს“ (100 ჭაბუკსა და 100 ქალწულს) გზავნიდა' },
      { en: 'Colchis was the capital of the 1st Satrapy', ka: 'კოლხეთი პირველი სატრაპიის დედაქალაქი იყო' },
      { en: 'Colchis conquered Persepolis in 500 BCE', ka: 'კოლხეთმა დაიპყრო პერსეპოლისი' },
      { en: 'Colchis had no contact with Persia whatsoever', ka: 'კოლხეთს სპარსეთთან არანაირი კავშირი არ ჰქონია' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Herodotus states that Saspeires and southern Georgian tribes paid satrapy tribute (18th–19th satrapies), whereas Colchis offered periodic voluntary gifts.',
      ka: 'ჰეროდოტეს მიხედვით, სასპერები და მოსხები შედიოდნენ სატრაპიებში, ხოლო კოლხები სპარსეთის საზღვარზე ნებაყოფლობით ძღვენს აგზავნიდნენ.',
    },
  },
  {
    id: 'q-hist-iran-3',
    subjectId: 'history',
    topicId: 'hist-iran-empires',
    prompt: {
      en: 'Which Sasanian Shah captured Roman Emperor Valerian in 260 CE and promoted Zoroastrianism under priest Kartir?',
      ka: 'სასანიანთა რომელმა შაჰმა დაატყვევა რომის იმპერატორი ვალერიანე 260 წელს?',
    },
    options: [
      { en: 'Shapur I', ka: 'შაბურ I-მა' },
      { en: 'Yazdegerd III', ka: 'იეზდიგერდ III-მ' },
      { en: 'Xerxes I', ka: 'ქსერქსე I-მა' },
      { en: 'Artaxerxes II', ka: 'არტაქსერქსე II-მ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Shapur I defeated and captured Emperor Valerian at Edessa (260 CE), carving the triumph at Naqsh-e Rostam.',
      ka: 'შაბურ I-მა ედესასთან ბრძოლაში ტყვედ ჩაიგდო ვალერიანე და ეს გამარჯვება ნაყშ-ე რუსთამის კლდეზე უკვდავყო.',
    },
  },
  {
    id: 'q-hist-iran-4',
    subjectId: 'history',
    topicId: 'hist-iran-empires',
    prompt: {
      en: 'What did the 562 CE Fifty-Year Peace between Byzantine Emperor Justinian I and Sasanian Shah Khosrow I Anushirvan decide regarding Lazika (Egrisi)?',
      ka: 'რა გადაწყდა ეგრისის (ლაზიკის) შესახებ 562 წლის ბიზანტია-ირანის 50-წლიანი ზავით?',
    },
    options: [
      { en: 'Sasanian Iran renounced claims to Lazika, recognizing Byzantine dominance in western Georgia', ka: 'ირანმა უარი თქვა ეგრისზე და აღიარა ბიზანტიის უპირატესობა დასავლეთ საქართველოში' },
      { en: 'Eastern and Western Georgia were permanently annexed by China', ka: 'მთელი საქართველო შეუერთდა ჩინეთს' },
      { en: 'Sasanian forces occupied Kutaisi permanently', ka: 'სასანიანებმა სამუდამოდ დაიკავეს ქუთაისი' },
      { en: 'Lazika conquered Constantinople', ka: 'ეგრისმა დაიპყრო კონსტანტინოპოლი' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Ending the Great War of Lazika (541–562 CE), Khosrow I ceded claims over Lazika in exchange for annual Byzantine gold payments.',
      ka: 'ეგრისის დიდი ომის (541–562) დასრულების შემდეგ ირანმა ოქროს ხარკის სანაცვლოდ ეგრისზე პრეტენზია დათმო.',
    },
  },

  // ===================== HISTORY: ALEXANDER THE GREAT (4) =====================
  {
    id: 'q-hist-alex-1',
    subjectId: 'history',
    topicId: 'hist-alexander',
    prompt: {
      en: 'Which 331 BCE battle in northern Mesopotamia shattered Darius III’s final grand army and sealed the fall of the Achaemenid Empire?',
      ka: 'ძვ. წ. 331 წლის რომელმა ბრძოლამ დაასრულა დარიოს III-ის წინააღმდეგობა და აქემენიანთა იმპერია?',
    },
    options: [
      { en: 'Battle of Granicus', ka: 'გრანიკოსის ბრძოლამ' },
      { en: 'Battle of Gaugamela', ka: 'გავგამელას ბრძოლამ' },
      { en: 'Battle of Thermopylae', ka: 'თერმოპილეს ბრძოლამ' },
      { en: 'Battle of Actium', ka: 'აქციუმის ბრძოლამ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'At Gaugamela (331 BCE), Alexander broke Darius III’s center with an oblique cavalry thrust, opening Babylon, Susa, and Persepolis.',
      ka: 'გავგამელასთან გამარჯვებამ ალექსანდრე მაკედონელს გზა გაუხსნა ბაბილონის, სუზასა და პერსეპოლისისკენ.',
    },
  },
  {
    id: 'q-hist-alex-2',
    subjectId: 'history',
    topicId: 'hist-alexander',
    prompt: {
      en: 'Who were the "Diadochi" following Alexander the Great’s death in Babylon in 323 BCE?',
      ka: 'ვინ იყვნენ „დიადოქოსები“ ალექსანდრე მაკედონელის გარდაცვალების შემდეგ (ძვ. წ. 323 წ.)?',
    },
    options: [
      { en: 'Spartan helots who revolted in Greece', ka: 'სპარტაში აჯანყებული ჰელოტები' },
      { en: 'Alexander’s rival generals (Ptolemy, Seleucus, Antigonus) who divided his empire into Hellenistic kingdoms', ka: 'ალექსანდრეს სარდლები (პტოლემე, სელევკოსი, ანტიგონე), რომლებმაც მისი იმპერია გაინაწილეს' },
      { en: 'Roman consuls during the Punic Wars', ka: 'რომის კონსულები პუნიკურ ომებში' },
      { en: 'Achaemenid fire priests', ka: 'სპარსელი მოგვები' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Diadochi ("successors") fought four decades of wars after 323 BCE, creating the Ptolemaic, Seleucid, and Antigonid Hellenistic states.',
      ka: 'დიადოქოსებმა („მემკვიდრეებმა“) შექმნეს ელინისტური სამეფოები — პტოლემეების ეგვიპტე, სელევკიდების სირია-ირანი და მაკედონია.',
    },
  },
  {
    id: 'q-hist-alex-3',
    subjectId: 'history',
    topicId: 'hist-alexander',
    prompt: {
      en: 'How does the medieval Georgian chronicle "Kartlis Tskhovreba" connect Alexander the Great to Kartli’s early history?',
      ka: 'როგორ უკავშირებს ქართული მატიანე („ქართლის ცხოვრება“) ალექსანდრე მაკედონელს ქართლის ადრეულ ისტორიას?',
    },
    options: [
      { en: 'It claims Alexander installed Azon in Mtskheta, whom Pharnavaz I later overthrew to found the Kingdom of Kartli', ka: 'მატიანის მიხედვით, ალექსანდრემ მცხეთაში დატოვა მმართველი აზონი, რომელიც შემდგომ ფარნავაზ I-მა დაამარცხა' },
      { en: 'It claims Alexander built Gelati Academy', ka: 'თითქოს ალექსანდრემ დააარსა გელათის აკადემია' },
      { en: 'It states Alexander signed the 1783 Treaty', ka: 'თითქოს მან დადო 1783 წლის ტრაქტატი' },
      { en: 'It never mentions Alexander at all', ka: 'საერთოდ არ ახსენებს ალექსანდრეს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'While modern historians know Alexander never invaded Kartli in person, the chronicles use Azon as a literary foil for Pharnavaz I’s liberation.',
      ka: 'მიუხედავად იმისა, რომ ისტორიულად ალექსანდრე ქართლში არ ყოფილა, მატიანე აზონის დამხობით განადიდებს ფარნავაზ I-ის გამეფებას.',
    },
  },
  {
    id: 'q-hist-alex-4',
    subjectId: 'history',
    topicId: 'hist-alexander',
    prompt: {
      en: 'What military innovation introduced by Philip II enabled Macedonian armies to crush traditional Greek hoplite phalanxes?',
      ka: 'ფილიპე II-ის რომელი სამხედრო რეფორმა იქცა მაკედონელთა გამარჯვებების საფუძვლად?',
    },
    options: [
      { en: 'The deep phalanx armed with 5–6 meter sarissa pikes coordinated with Companion heavy cavalry', ka: 'გრძელი შუბებით (სარისებით) აღჭურვილი მჭიდრო ფალანგისა და მძიმე კავალერიის შეთანხმებული მოქმედება' },
      { en: 'Gunpowder artillery', ka: 'დენთის არტილერია' },
      { en: 'Trireme naval ramming only', ka: 'მხოლოდ საზღვაო ტრირემები' },
      { en: 'Scythed war chariots alone', ka: 'მხოლოდ ცელიანი ეტლები' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Philip II paired the dense sarissa pike wall (pinning enemy infantry) with elite Hetairoi (Companion) cavalry delivering flank shocks.',
      ka: 'სარისებით შეიარაღებული ფალანგა აკავებდა მოწინააღმდეგეს ფრონტიდან, ხოლო კავალერია გადამწყვეტ დარტყმას აყენებდა ფლანგიდან.',
    },
  },

  // ===================== HISTORY: COMPLETE HISTORY OF ROME (4) =====================
  {
    id: 'q-hist-rome-1',
    subjectId: 'history',
    topicId: 'hist-rome-complete',
    prompt: {
      en: 'Which crucial victory in 202 BCE ended the Second Punic War and forced Hannibal’s Carthage to surrender?',
      ka: 'ძვ. წ. 202 წლის რომელმა ბრძოლამ დაასრულა მეორე პუნიკური ომი სციპიონ აფრიკელის გამარჯვებით ჰანიბალზე?',
    },
    options: [
      { en: 'Battle of Cannae', ka: 'კანეს ბრძოლამ' },
      { en: 'Battle of Zama', ka: 'ზამას ბრძოლამ' },
      { en: 'Battle of Pharsalus', ka: 'ფარსალოსის ბრძოლამ' },
      { en: 'Battle of Marathon', ka: 'მარათონის ბრძოლამ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Scipio Africanus invaded North Africa and defeated Hannibal Barca at Zama in 202 BCE.',
      ka: 'სციპიონ აფრიკელმა აფრიკაში გადაიტანა ომი და ზამასთან დაამარცხა ჰანიბალი (ძვ. წ. 202 წ.).',
    },
  },
  {
    id: 'q-hist-rome-2',
    subjectId: 'history',
    topicId: 'hist-rome-complete',
    prompt: {
      en: 'In 65 BCE, which Roman commander campaigned in Iberia (Kartli) and Colchis, clashing with King Artag at Mtskheta?',
      ka: 'ძვ. წ. 65 წელს რომელმა რომაელმა სარდალმა ილაშქრა იბერიასა და კოლხეთში, ქართლის მეფე არტაგის წინააღმდეგ?',
    },
    options: [
      { en: 'Julius Caesar', ka: 'იულიუს კეისარმა' },
      { en: 'Gnaeus Pompey (Pompey the Great)', ka: 'გნეუს პომპეუსმა' },
      { en: 'Emperor Hadrian', ka: 'იმპერატორმა ადრიანემ' },
      { en: 'Marcus Antonius', ka: 'მარკუს ანტონიუსმა' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Pursuing Mithridates VI of Pontus, Pompey entered Iberia in 65 BCE, overcame King Artag’s forces at Armazi, and concluded an alliance.',
      ka: 'მითრიდატე VI-ის დევნისას გნეუს პომპეუსმა ძვ. წ. 65 წ. დაამარცხა მეფე არტაგი და იბერია რომის მოკავშირედ აქცია.',
    },
  },
  {
    id: 'q-hist-rome-3',
    subjectId: 'history',
    topicId: 'hist-rome-complete',
    prompt: {
      en: 'Which 2nd-century CE Iberian king visited Rome with his family under Antoninus Pius and received an equestrian statue at the Temple of Bellona?',
      ka: 'II საუკუნეში იბერიის რომელი მეფე ეწვია რომს ანტონინუს პიუსის დროს და ცხენოსანი ქანდაკება დაუდგეს?',
    },
    options: [
      { en: 'Pharnavaz I', ka: 'ფარნავაზ I' },
      { en: 'Pharsman II Kveli (the Good)', ka: 'ფარსმან II ქველი' },
      { en: 'Vakhtang Gorgasali', ka: 'ვახტანგ გორგასალი' },
      { en: 'Ashot Kurapalat', ka: 'აშოტ კურაპალატი' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Cassius Dio records that Antoninus Pius enlarged Pharsman II’s territory and honored him with a statue in Rome’s Temple of Bellona.',
      ka: 'რომაელი ისტორიკოსის, დიონ კასიუსის ცნობით, ანტონინუს პიუსმა პატივით მიიღო ფარსმან II ქველი და ბელონას ტაძარში მისი ქანდაკება აღმართა.',
    },
  },
  {
    id: 'q-hist-rome-4',
    subjectId: 'history',
    topicId: 'hist-rome-complete',
    prompt: {
      en: 'What milestone did Emperor Constantine I accomplish with the Edict of Milan in 313 CE?',
      ka: 'რა მნიშვნელოვანი აქტი გამოსცა იმპერატორმა კონსტანტინე დიდმა 313 წელს მილანში?',
    },
    options: [
      { en: 'Legalized Christianity and ended imperial persecution across the Roman Empire', ka: 'დააკანონა ქრისტიანობა და შეწყვიტა ქრისტიანთა დევნა რომის იმპერიაში' },
      { en: 'Abolished the Roman Senate permanently', ka: 'სამუდამოდ გააუქმა სენატი' },
      { en: 'Split Rome into four Western kingdoms', ka: 'დასავლეთ რომი ოთხ სამეფოდ დაყო' },
      { en: 'Surrendered Italy to Odoacer', ka: 'დაუთმო იტალია ოდოაკრს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Edict of Milan (313 CE) granted freedom of worship to Christians, shortly before Constantine founded Constantinople (330 CE).',
      ka: '313 წ. მილანის ედიქტმა ქრისტიანობა ნებადართულ და თანასწორუფლებიან რელიგიად გამოაცხადა.',
    },
  },

  // ===================== LITERATURE: SHUSHANIK (4) =====================
  {
    id: 'q-lit-shush-1',
    subjectId: 'literature',
    topicId: 'lit-shushanik',
    prompt: {
      en: 'Why does Pitiakhsh Varsken travel to Shah Peroz’s Persian court at the beginning of "Martyrdom of Shushanik"?',
      ka: 'რა მიზნით გაემგზავრა ვარსქენ პიტიახში სპარსეთის მეფე პეროზის კარზე „შუშანიკის წამების“ დასაწყისში?',
    },
    options: [
      { en: 'To obtain Persian political/military favor by renouncing Christianity and promising to convert his family', ka: 'პოლიტიკური კარიერისა და შაჰის კეთილგანწყობისთვის უარყო ქრისტიანობა და ოჯახის გამაზდეანებაც აღუთქვა' },
      { en: 'To deliver Greek manuscripts to Gelati Academy', ka: 'გელათის აკადემიაში ხელნაწერების ჩასატანად' },
      { en: 'To be baptized in Abkhazia alongside Nerse', ka: 'აფხაზეთში მოსანათლად ნერსე ერისთავთან ერთად' },
      { en: 'To study under Grigol Khandzteli', ka: 'გრიგოლ ხანძთელთან სასწავლებლად' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Jakob Tsurtaveli writes that Varsken offered himself as a "gift" to Shah Peroz by abandoning Christianity for Zoroastrianism.',
      ka: 'იაკობ ხუცესის თქმით, ვარსქენმა ნებაყოფლობით უარყო ქრისტე პეროზის წინაშე მაზდეანობის მიღებით.',
    },
  },
  {
    id: 'q-lit-shush-2',
    subjectId: 'literature',
    topicId: 'lit-shushanik',
    prompt: {
      en: 'In "Martyrdom of Shushanik", what does the archaic noun „ტაძარი“ mean when Shushanik leaves her residence ("დაუტევა ტაძარი თჳსი")?',
      ka: 'რას ნიშნავს ძველი ქართული სიტყვა „ტაძარი“ ფრაზაში: „დაუტევა ტაძარი თჳსი“ („შუშანიკის წამება“)?',
    },
    options: [
      { en: 'Small prison cell', ka: 'ციხის პატარა სენაკს' },
      { en: 'Royal palace / princely residence', ka: 'სამეფო / სადედოფლო სასახლეს' },
      { en: 'Iron fireplace poker', ka: 'კერიის რკინის ჯოხს' },
      { en: 'Zoroastrian temple', ka: 'ცეცხლთაყვანისმცემელთა საკერპოს' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Old Georgian, „ტაძარი“ denoted a royal palace or great hall; Shushanik leaves her palace to enter the church ("შევიდა ეკლესიად").',
      ka: 'ძველ ქართულში „ტაძარი“ სასახლეს, პალატს აღნიშნავდა — შუშანიკმა დატოვა სასახლე და ეკლესიაში შევიდა.',
    },
  },
  {
    id: 'q-lit-shush-3',
    subjectId: 'literature',
    topicId: 'lit-shushanik',
    prompt: {
      en: 'What object („ასტამი“) did Varsken use to strike Shushanik during the banquet confrontation in Chapter V?',
      ka: 'რა საგანი ჩაარტყა ვარსქენმა შუშანიკს თავში V თავში („ასტამითა სცა თავსა“)?',
    },
    options: [
      { en: 'An iron hearth fire-poker', ka: 'კერიის რკინის ჯოხი (ცეცხლის საჩხრეკი)' },
      { en: 'A golden royal scepter', ka: 'ოქროს სამეფო კვერთხი' },
      { en: 'A wooden shepherd’s staff', ka: 'მწყემსის ხის ჯოხი' },
      { en: 'A stone pitcher', ka: 'ქვის დოქი' },
    ],
    correctIndex: 0,
    explanation: {
      en: '„ასტამი“ is an iron hearth poker used to stir coals—with which Varsken blinded one of Shushanik’s eyes during his rage.',
      ka: '„ასტამი“ კერიის რკინის საჩხრეკია, რომლითაც გაცოფებულმა ვარსქენმა დედოფალს თვალი დაუზიანა.',
    },
  },
  {
    id: 'q-lit-shush-4',
    subjectId: 'literature',
    topicId: 'lit-shushanik',
    prompt: {
      en: 'Where did Shushanik instruct Bishop Ioane and Jakob to bury her body in Chapter XII?',
      ka: 'სად დაკრძალვა უანდერძა შუშანიკმა იოანე ეპისკოპოსსა და იაკობს XII თავში?',
    },
    options: [
      { en: 'Inside Varsken’s Persian castle', ka: 'ვარსქენის სპარსულ ციხეში' },
      { en: 'On the very spot where she was first dragged out of the church by Varsken', ka: 'იმ ადგილას, საიდანაც ვარსქენმა პირველად გამოათრია იგი' },
      { en: 'In the Mtkvari River', ka: 'მდინარე მტკვარში' },
      { en: 'In Constantinople', ka: 'კონსტანტინოპოლში' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Her testament turned the site of her first public humiliation into a sanctified memorial shrine.',
      ka: 'შუშანიკმა უანდერძა, დაესაფლავებინათ იქ, „სადა-იგი პირველად გამოთრეულ ვიქმენ“ — დამცირების ადგილის სულიერ გამარჯვებად ქცევისთვის.',
    },
  },

  // ===================== LITERATURE: ABO & GRIGOL (6) =====================
  {
    id: 'q-lit-abo-1',
    subjectId: 'literature',
    topicId: 'lit-abo',
    prompt: {
      en: 'Who commissioned Ioane Sabanisdze to write "The Martyrdom of Abo of Tbilisi"?',
      ka: 'ვისი თხოვნით დაწერა იოვანე საბანისძემ „აბო თბილელის წამება“?',
    },
    options: [
      { en: 'Catholicos Samoel of Kartli', ka: 'ქართლის კათალიკოს სამოელის თხოვნით' },
      { en: 'King David IV the Builder', ka: 'დავით აღმაშენებლის ბრძანებით' },
      { en: 'Ashot I Kurapalat', ka: 'აშოტ კურაპალატის დავალებით' },
      { en: 'Queen Tamar', ka: 'თამარ მეფის თხოვნით' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The work opens with the preserved correspondence between Catholicos Samoel and Ioane Sabanisdze.',
      ka: 'თხზულებას წინ უძღვის სამოელ კათალიკოსის წერილი იოვანე საბანისძისადმი და მწერლის საპასუხო ეპისტოლე.',
    },
  },
  {
    id: 'q-lit-abo-2',
    subjectId: 'literature',
    topicId: 'lit-abo',
    prompt: {
      en: 'Why does Ioane Sabanisdze compare Abo to the "laborer of the eleventh hour" (მეთერთმეტე საათის მუშაკი) in Chapter IV?',
      ka: 'რატომ უწოდებს იოვანე საბანისძე აბოს „მეთერთმეტე საათის მუშაკს“ IV თავში?',
    },
    options: [
      { en: 'He worked eleven hours daily as a perfumer', ka: 'ნელსაცხებლების სახელოსნოში დღეში 11 საათს მუშაობდა' },
      { en: 'Although baptized late in life/history compared to born Christians, he earned equal eternal reward through martyrdom', ka: 'მიუხედავად იმისა, რომ ქრისტიანობას გვიან შეუერთდა, თავდადებით პირველთა თანაბარი სულიერი ჯილდო მიიღო' },
      { en: 'He arrived in Tbilisi at 11 o’clock at night', ka: 'თბილისში ღამის 11 საათზე შემოვიდა' },
      { en: 'He spent eleven years in prison', ka: '11 წელი გაატარა საპყრობილეში' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Drawing on Christ’s vineyard parable (Matthew 20), Ioane celebrates an Arab convert attaining spiritual equality with Kartli’s oldest martyrs.',
      ka: 'მათეს სახარების იგავით ავტორი გვიჩვენებს, რომ გვიან მოქცეული აბო თავისი მოწამეობით უძველეს წმინდანებს გაუტოლდა.',
    },
  },
  {
    id: 'q-lit-abo-3',
    subjectId: 'literature',
    topicId: 'lit-abo',
    prompt: {
      en: 'Where did Abo finally receive Christian baptism during his journey with Nerse Eristavi?',
      ka: 'სად მოინათლა ქრისტიანად აბო თბილელი ნერსე ერისთავთან ერთად დევნილობისას?',
    },
    options: [
      { en: 'In Baghdad', ka: 'ბაღდადში' },
      { en: 'In Abkhazia (beyond Arab jurisdiction)', ka: 'აფხაზეთში (არაბთაგან თავისუფალ ქრისტიანულ მხარეში)' },
      { en: 'In Tsurtavi prison', ka: 'ცურტავის ციხეში' },
      { en: 'In Khandzta Monastery', ka: 'ხანძთის მონასტერში' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Fearing Arab reprisals in Kartli and Khazaria, Abo was secretly and freely baptized after reaching Christian Abkhazia.',
      ka: 'ქართლში დარჩენისა და ხაზარეთში გადასვლის შემდეგ აბო უსაფრთხოდ აფხაზეთში მოინათლა, შემდეგ კი ნებით დაბრუნდა თბილისში.',
    },
  },
  {
    id: 'q-lit-grig-1',
    subjectId: 'literature',
    topicId: 'lit-grigol',
    prompt: {
      en: 'Which landmark cultural definition of Georgia appears in Giorgi Merchule’s "Life of Grigol Khandzteli" (951 CE)?',
      ka: 'როგორ განსაზღვრავს გიორგი მერჩულე „ქართლს“ (საქართველოს ერთიანობას) „გრიგოლ ხანძთელის ცხოვრებაში“?',
    },
    options: [
      { en: 'All lands where liturgy and all prayers are celebrated in the Georgian language', ka: 'ყველა ვრცელი ქვეყანა, სადაც ქართული ენით შეიწირვის ჟამი და ლოცვა ყოველი აღესრულების' },
      { en: 'Only the fortified city walls of Mtskheta', ka: 'მხოლოდ მცხეთის გალავნის შიგნით არსებული მიწა' },
      { en: 'Territories paying taxes to the Tbilisi Emir', ka: 'მხოლოდ თბილისის საამიროს გადასახადის გადამხდელნი' },
      { en: 'Lands north of the Danube River', ka: 'დუნაის ჩრდილოეთით მდებარე მიწები' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Merchule’s "ქართლად ფრიადი ქუეყანაჲ აღირაცხების..." unites fragmented Georgian principalities through shared liturgical language.',
      ka: 'მერჩულეს ცნობილი ფორმულა ენასა და ღვთისმსახურებას აქცევს ქართველი ერის გამაერთიანებელ საყრდენად.',
    },
  },
  {
    id: 'q-lit-grig-2',
    subjectId: 'literature',
    topicId: 'lit-grigol',
    prompt: {
      en: 'Who stood up to Prince Ashot I Kurapalat and refused to hand back the woman Grigol had sheltered at Mere Convent?',
      ka: 'ვინ უთხრა კატეგორიული უარი აშოტ დიდ კურაპალატს მერეს მონასტერში შეფარებული ქალის დაბრუნებაზე?',
    },
    options: [
      { en: 'Mother Pebronia', ka: 'დედა ფებრონიამ' },
      { en: 'Queen Shushanik', ka: 'დედოფალმა შუშანიკმა' },
      { en: 'Jojik’s wife', ka: 'ჯოჯიკის ცოლმა' },
      { en: 'Queen Nana', ka: 'დედოფალმა ნანამ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Abbess Pebronia shut the gates of Mere nunnery to the powerful Bagratid prince, earning Ashot’s humble admiration.',
      ka: 'მერეს მონასტრის წინამძღვარმა დედა ფებრონიამ არ შეუშინდა ხელმწიფის ძალაუფლებას და მორალური სიმტკიცით აშოტიც კი განაცვიფრა.',
    },
  },
  {
    id: 'q-lit-grig-3',
    subjectId: 'literature',
    topicId: 'lit-grigol',
    prompt: {
      en: 'Which solitary elder welcomed Grigol to Khandzta by miraculous foreknowledge ("მარტომყოფი")?',
      ka: 'რომელმა მეუდაბნოე ბერმა დაუთმო გრიგოლს ხანძთის ადგილი ღვთიური ჩვენებით?',
    },
    options: [
      { en: 'Hermit Khuedios', ka: 'მარტომყოფმა ბერმა ხუედიოსმა' },
      { en: 'Priest Jakob', ka: 'იაკობ ხუცესმა' },
      { en: 'Pitiakhsh Varsken', ka: 'ვარსქენ პიტიახშმა' },
      { en: 'Bishop Aphots', ka: 'ეპისკოპოსმა აფოცმა' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Aged hermit Khuedios awaited Grigol in Khandzta after receiving a divine vision, asking only to die peacefully without others settling until his passing.',
      ka: 'ხუედიოსმა გამოცხადებით იცოდა გრიგოლის მოსვლის შესახებ და კლდოვანი ხანძთა მას გადააბარა.',
    },
  },

  // ===================== GRAMMAR: PHONETICS & MORPHOLOGY (4) =====================
  {
    id: 'q-gram-pm-1',
    subjectId: 'literature',
    topicId: 'lit-grammar-phonetics-morphology',
    prompt: {
      en: 'Which triad of Georgian stops accurately lists Voiced → Aspirated → Glottalized Ejective?',
      ka: 'თანხმოვანთა რომელ სამეულშია სწორად დალაგებული მჟღერი → ფშვინვიერი → მკვეთრი ბგერები?',
    },
    options: [
      { en: 'ბ — ფ — პ (and გ — ქ — კ)', ka: 'ბ — ფ — პ (აგრეთვე გ — ქ — კ)' },
      { en: 'პ — ბ — ფ', ka: 'პ — ბ — ფ' },
      { en: 'ა — ე — ი', ka: 'ა — ე — ი' },
      { en: 'მ — ნ — რ', ka: 'მ — ნ — რ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Georgian stops form harmonic triads: voiced (ბ, დ, გ, ძ, ჯ), voiceless aspirated (ფ, თ, ქ, ც, ჩ), and ejective (პ, ტ, კ, წ, ჭ).',
      ka: 'ხშული თანხმოვნების სწორი რიგია: მჟღერი (ბ, დ, გ) — ფშვინვიერი (ფ, თ, ქ) — მკვეთრი (პ, ტ, კ).',
    },
  },
  {
    id: 'q-gram-pm-2',
    subjectId: 'literature',
    topicId: 'lit-grammar-phonetics-morphology',
    prompt: {
      en: 'Identify the correctly declined noun forms showing truncation (კვეცა) vs non-truncation:',
      ka: 'რომელ ვარიანტშია სწორად გამოყენებული ხმოვანფუძიან სახელთა კვეცა და უკვეცელობა?',
    },
    options: [
      { en: 'დედის, მთვარის, წყაროსი, გიორგის', ka: 'დედის, მთვარის, წყაროსი, გიორგის' },
      { en: 'დედასი, მთვარესი, წყარის, გიორგას', ka: 'დედასი, მთვარესი, წყარის, გიორგას' },
      { en: 'მთის, დღესი, რუს, შოთის', ka: 'მთის, დღესი, რუს, შოთის' },
      { en: 'კედელის, ფანჯარის, მამლის', ka: 'კედელის, ფანჯარის, მამლის' },
    ],
    correctIndex: 0,
    explanation: {
      en: '-ა and -ე common nouns truncate (დედის, მთვარის), -ო/-უ stems never truncate (წყაროსი), and proper names never truncate (გიორგის, შოთას).',
      ka: 'საზოგადო -ა/-ე ფუძეები იკვეცება (დედის, მთვარის), -ო/-უ უკვეცელია (წყაროსი), საკუთარი სახელები კი არასდროს იკვეცება (გიორგის).',
    },
  },
  {
    id: 'q-gram-pm-3',
    subjectId: 'literature',
    topicId: 'lit-grammar-phonetics-morphology',
    prompt: {
      en: 'Why does „სთხოვა“ take „ს-“ while „ჰკითხა“ takes „ჰ-“?',
      ka: 'რატომ იწერება „სთხოვა“ ს- პრეფიქსით, ხოლო „ჰკითხა“ — ჰ- პრეფიქსით?',
    },
    options: [
      { en: 'Both mark a 3rd-person indirect object: ს- precedes dentals/affricates (თ), while ჰ- precedes velars/labials (კ)', ka: 'ორივე III ირიბი ობიექტის ნიშანია: თ-ს წინ ს- იწერება, ხოლო კ-ს წინ — ჰ-' },
      { en: 'ს- denotes future tense and ჰ- denotes plural', ka: 'ს- მომავალ დროს აღნიშნავს, ჰ- კი მრავლობითს' },
      { en: 'They are optional stylistic variants', ka: 'ორივე თავისუფალი სტილისტური ვარიანტია' },
      { en: 'They mark passive voice only', ka: 'მხოლოდ ვნებით გვარს გამოხატავენ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Phonotactic rules dictate ს- before დ, თ, ტ, ძ, ც, წ, ჯ, ჩ, ჭ and ჰ- before ბ, ფ, პ, გ, ქ, კ, ყ.',
      ka: 'III ირიბი ობიექტის ნიშანი ს- იწერება დ, თ, ტ, ძ, ც, წ, ჯ, ჩ, ჭ ბგერების წინ; ჰ- კი — ბ, ფ, პ, გ, ქ, კ, ყ-ს წინ.',
    },
  },
  {
    id: 'q-gram-pm-4',
    subjectId: 'literature',
    topicId: 'lit-grammar-phonetics-morphology',
    prompt: {
      en: 'In Georgian verb morphology, what distinguishes „ვიშენებ“ (ი- version) from „ვუშენებ“ (უ- version)?',
      ka: 'ზმნის კატეგორიის მიხედვით, რა განსხვავებაა „ვიშენებ“ და „ვუშენებ“ ფორმებს შორის?',
    },
    options: [
      { en: 'Version (ქცევა): ი- denotes action for oneself (სათავისო), while უ- denotes action for another person (სასხვისო)', ka: 'ქცევა: ი- არის სათავისო ქცევა (ჩემთვის), ხოლო უ- — სასხვისო ქცევა (სხვისთვის)' },
      { en: 'One is present tense and the other is past', ka: 'ერთი აწმყოა, მეორე — წარსული' },
      { en: 'One is singular and the other is plural', ka: 'ერთი მხოლოობითია, მეორე — მრავლობითი' },
      { en: 'They have identical meaning and differ only in dialect', ka: 'მნიშვნელობით სრულიად იდენტურია' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Version vowels modify beneficiary orientation: ვ-ი-შენებ = building for myself; ვ-უ-შენებ = building for someone else.',
      ka: 'ქცევის ხმოვანი განსაზღვრავს ვისთვის სრულდება მოქმედება: სათავისო (ი-) vs სასხვისო (უ-).',
    },
  },

  // ===================== GRAMMAR: SYNTAX, ORTHOGRAPHY & STYLISTICS (4) =====================
  {
    id: 'q-gram-so-1',
    subjectId: 'literature',
    topicId: 'lit-grammar-syntax-orthography',
    prompt: {
      en: 'Identify the case of Subject and Direct Object for the Series III (Perfect / თურმეობითი) transitive sentence „მოსწავლეს წერილი დაუწერია“:',
      ka: 'რომელ ბრუნვებში დგას სუბიექტი და პირდაპირი ობიექტი III სერიის წინადადებაში: „მოსწავლეს წერილი დაუწერია“?',
    },
    options: [
      { en: 'Subject in Dative (-ს), Direct Object in Nominative (-ი) — inversion', ka: 'სუბიექტი მიცემითში (-ს), პირდაპირი ობიექტი სახელობითში (-ი)' },
      { en: 'Subject in Ergative (-მა), Direct Object in Dative (-ს)', ka: 'სუბიექტი მოთხრობითში (-მა), ობიექტი მიცემითში (-ს)' },
      { en: 'Subject in Nominative (-ი), Direct Object in Ergative (-მა)', ka: 'სუბიექტი სახელობითში, ობიექტი მოთხრობითში' },
      { en: 'Both in Genitive (-ის)', ka: 'ორივე ნათესაობითში' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Series III (Evidential/Perfect), transitive verbs undergo syntactic inversion: the logical Subject takes Dative and the Object takes Nominative.',
      ka: 'III სერიაში გარდამავალ ზმნას ახასიათებს ინვერსია: სუბიექტი მიცემით ბრუნვაშია (მოსწავლეს), პირდაპირი ობიექტი — სახელობითში (წერილი).',
    },
  },
  {
    id: 'q-gram-so-2',
    subjectId: 'literature',
    topicId: 'lit-grammar-syntax-orthography',
    prompt: {
      en: 'Which sentence correctly applies inanimate plural subject agreement and numeral noun agreement?',
      ka: 'რომელი წინადადება იცავს ზუსტად რიცხვში შეთანხმების წესს?',
    },
    options: [
      { en: 'სამი მოსწავლე შევიდა და ფანჯრები გააღო; ფოთლები ეზოში ცვივა.', ka: 'სამი მოსწავლე შევიდა და ფანჯრები გააღო; ფოთლები ეზოში ცვივა.' },
      { en: 'სამი მოსწავლეები შევიდნენ და ფანჯრები გააღეს; ფოთლები ცვივიან.', ka: 'სამი მოსწავლეები შევიდნენ და ფანჯრები გააღეს; ფოთლები ცვივიან.' },
      { en: 'მრავალი წიგნები მაგიდაზე დევენ.', ka: 'მრავალი წიგნები მაგიდაზე დევენ.' },
      { en: 'ხუთი მეგობრები მოვიდნენ.', ka: 'ხუთი მეგობრები მოვიდნენ.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Nouns following numerals („სამი მოსწავლე“) stay singular (taking singular verb „შევიდა“), and inanimate plural subjects („ფოთლები“) take singular verbs („ცვივა“).',
      ka: 'რიცხვითი სახელის შემდეგ არსებითი მხოლოობითშია (სამი მოსწავლე შევიდა), უსულო -ებ- სუფიქსიან სუბიექტს („ფოთლები“) კი ზმნა მხოლოობითში შეეწყობა („ცვივა“).',
    },
  },
  {
    id: 'q-gram-so-3',
    subjectId: 'literature',
    topicId: 'lit-grammar-syntax-orthography',
    prompt: {
      en: 'Which choice eliminates both pleonasm (redundant wording) and incorrect calques?',
      ka: 'რომელი ფრაზაა თავისუფალი პლეონაზმისა და კალკისგან?',
    },
    options: [
      { en: 'შეხვედრა დროულად გაიმართა და სტუმრები შინ დაბრუნდნენ.', ka: 'შეხვედრა დროულად გაიმართა და სტუმრები შინ დაბრუნდნენ.' },
      { en: 'შეხვედრას ადგილი ჰქონდა და სტუმრები უკან დაბრუნდნენ.', ka: 'შეხვედრას ადგილი ჰქონდა და სტუმრები უკან დაბრუნდნენ.' },
      { en: 'ავტორმა თავისი საკუთარი ავტობიოგრაფია გამოაქვეყნა.', ka: 'ავტორმა თავისი საკუთარი ავტობიოგრაფია გამოაქვეყნა.' },
      { en: 'პირველად პიონერად საუბარი მიდის რამოდენიმე საკითხზე.', ka: 'პირველად პიონერად საუბარი მიდის რამოდენიმე საკითხზე.' },
    ],
    correctIndex: 0,
    explanation: {
      en: '„გაიმართა“ avoids the calque „ადგილი ჰქონდა“, while „შინ დაბრუნდნენ“ avoids the pleonasm „უკან დაბრუნდნენ“.',
      ka: '„გაიმართა“ სწორია კალკის „ადგილი ჰქონდა“-ს ნაცვლად, ხოლო „შინ დაბრუნდნენ“ არ იმეორებს ზედმეტ „უკან“-ს.',
    },
  },
  {
    id: 'q-gram-so-4',
    subjectId: 'literature',
    topicId: 'lit-grammar-syntax-orthography',
    prompt: {
      en: 'Distinguish the paronyms „ცნება“ and „მცნება“ accurately:',
      ka: 'როგორ განსხვავდება პარონიმები „ცნება“ და „მცნება“?',
    },
    options: [
      { en: '„ცნება“ means scholarly concept/term; „მცნება“ means moral/religious commandment', ka: '„ცნება“ სამეცნიერო-ლოგიკური ტერმინია, ხოლო „მცნება“ — ზნეობრივი/რელიგიური კანონი (მაგ., ათი მცნება)' },
      { en: '„მცნება“ is only plural of „ცნება“', ka: '„მცნება“ მხოლოდ მრავლობითი ფორმაა' },
      { en: 'Both mean exactly the same in modern Georgian', ka: 'ორივე სრული სინონიმია' },
      { en: '„ცნება“ means greeting', ka: '„ცნება“ მისალმებას ნიშნავს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Philosophy/math uses „ცნება“ (concept, e.g., ფუნქციის ცნება), whereas ethics/scripture uses „მცნება“ (ათი მცნება).',
      ka: 'მათემატიკასა და ლოგიკაში იხმარება „ცნება“ (მაგ., სიმრავლის ცნება), ხოლო ზნეობრივ დანაბარებში — „მცნება“ (ათი მცნება).',
    },
  },
];

export const EXPANSION_NAEC_QUESTIONS: NaecQuestion[] = [
  // ===================== NAEC HISTORY EXPANSION (8) =====================
  {
    id: 'naec-hist-9',
    subjectId: 'history',
    sectionTag: { en: 'Chronology · 1 pt', ka: 'ქრონოლოგია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Order these Classical & Roman milestones from earliest to latest: (I) Battle of Gaugamela, (II) Pompey’s campaign in Iberia, (III) Battle of Marathon, (IV) Edict of Milan.',
      ka: 'დაალაგე მოვლენები ქრონოლოგიურად უძველესიდან უახლესისკენ: (I) გავგამელას ბრძოლა, (II) პომპეუსის ლაშქრობა იბერიაში, (III) მარათონის ბრძოლა, (IV) მილანის ედიქტი.',
    },
    options: [
      { en: 'III → I → II → IV', ka: 'III → I → II → IV' },
      { en: 'I → III → II → IV', ka: 'I → III → II → IV' },
      { en: 'III → II → I → IV', ka: 'III → II → I → IV' },
      { en: 'II → I → III → IV', ka: 'II → I → III → IV' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Marathon (490 BCE, III) → Gaugamela (331 BCE, I) → Pompey in Iberia (65 BCE, II) → Edict of Milan (313 CE, IV).',
      ka: 'მარათონი (ძვ. წ. 490, III) → გავგამელა (ძვ. წ. 331, I) → პომპეუსი იბერიაში (ძვ. წ. 65, II) → მილანის ედიქტი (ახ. წ. 313, IV).',
    },
  },
  {
    id: 'naec-hist-10',
    subjectId: 'history',
    sectionTag: { en: 'Source Analysis · 2 pts', ka: 'წყაროს ანალიზი · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '"When Antoninus Pius enlarged his territory, he came to Rome with his wife and son, performed military exercises with his nobles, and was granted permission to offer sacrifice on the Capitol and receive an equestrian statue in the Temple of Bellona." (Cassius Dio)',
      ka: '„ანტონინუს პიუსმა გაუფართოვა სამფლობელოები... იგი მეუღლითა და ძითურთ ჩავიდა რომში, დიდებულებთან ერთად იასპარეზა, კაპიტოლიუმზე მსხვერპლი შესწირა და ბელონას ტაძარში ცხენოსანი ქანდაკებაც დაუდგეს.“ (დიონ კასიუსი)',
    },
    prompt: {
      en: 'Which Georgian monarch and diplomatic relationship are described by Roman historian Cassius Dio?',
      ka: 'რომელი ქართველი მეფე და იბერია-რომის ურთიერთობაა აღწერილი დიონ კასიუსის ამ წყაროში?',
    },
    options: [
      { en: 'King Pharsman II Kveli (the Good) of Iberia, treated as a prestigious equal ally by 2nd-century Rome', ka: 'ქართლის მეფე ფარსმან II ქველი, რომელსაც II საუკუნის რომი უმაღლეს მოკავშირედ აფასებდა' },
      { en: 'King Artag fighting Pompey in 65 BCE', ka: 'მეფე არტაგი პომპეუსთან ბრძოლისას (ძვ. წ. 65)' },
      { en: 'King Gubaz II during the Lazic War', ka: 'ეგრისის მეფე გუბაზ II 541 წელს' },
      { en: 'King Pharnavaz I welcoming Alexander', ka: 'ფარნავაზ I ალექსანდრე მაკედონელთან შეხვედრისას' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pharsman II Kveli’s triumphal visit to Rome (~142 CE) demonstrates Iberian independence and high diplomatic standing during the Pax Romana.',
      ka: 'ფარსმან II ქველის ვიზიტი რომში (II ს.) იბერიის სამეფოს სიძლიერისა და რომთან მოკავშირეობის ნათელი დასტურია.',
    },
  },
  {
    id: 'naec-hist-11',
    subjectId: 'history',
    sectionTag: { en: 'Ancient Civilizations · 1 pt', ka: 'ძველი ცივილიზაციები · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Why is the 1259 BCE Treaty of Kadesh between Egypt and the Hittite Empire considered a landmark in world diplomacy?',
      ka: 'რით არის გამორჩეული ძვ. წ. 1259 წელს ეგვიპტესა და ხეთებს შორის დადებული კადეშის ხელშეკრულება?',
    },
    options: [
      { en: 'It is the oldest preserved international bilateral peace & mutual-defense treaty (Ramesses II & Hattusili III)', ka: 'ის არის მსოფლიო ისტორიაში უძველესი შემორჩენილი წერილობითი საერთაშორისო სამშვიდობო ზავი (რამსეს II და ხათუსილი III)' },
      { en: 'It invented alphabetic writing in Phoenicia', ka: 'მასში პირველად შეიქმნა ფინიკიური ანბანი' },
      { en: 'It ended the Peloponnesian War', ka: 'მან დაასრულა პელოპონესის ომი' },
      { en: 'It partitioned Alexander’s empire among the Diadochi', ka: 'მან გაყო ალექსანდრეს იმპერია' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Surviving in both Egyptian hieroglyphs and Akkadian cuneiform tablets, the Kadesh Treaty set terms for non-aggression and alliance.',
      ka: 'ეგვიპტურ იეროგლიფებსა და აქადურ ლურსმულ ფირფიტებზე შემორჩენილი კადეშის ზავი უძველესი დიპლომატიური დოკუმენტია.',
    },
  },
  {
    id: 'naec-hist-12',
    subjectId: 'history',
    sectionTag: { en: 'Iran & Georgia · 2 pts', ka: 'ირანი და საქართველო · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '"The Saspeires, Alarodians, and Matieni belonged to the 18th satrapy; the Moschi, Tibareni, Macrones, and Mossynoeci formed the 19th... while the Colchians brought every five years a voluntary gift of one hundred boys and one hundred girls." (Herodotus)',
      ka: '„მეთვრამეტე ოლქში შედიოდნენ სასპერები... მეცხრამეტეში — მოსხები, ტიბარენები, მაკრონები და მოსინიკები... ხოლო კოლხები ხუთ წელიწადში ერთხელ ძღვნად გზავნიდნენ ას ჭაბუკსა და ას ქალწულს.“ (ჰეროდოტე)',
    },
    prompt: {
      en: 'What historical conclusion does Herodotus’s account support regarding Achaemenid Iran and Georgian tribes?',
      ka: 'რა ისტორიული დასკვნა გამომდინარეობს ჰეროდოტეს ამ ცნობიდან აქემენიანთა ირანისა და ქართული ტომების შესახებ?',
    },
    options: [
      { en: 'Southwestern Georgian tribes were directly taxed inside Achaemenid satrapies, whereas northern Colchis maintained autonomous treaty-gift status', ka: 'სამხრეთ-დასავლეთ ქართული ტომები უშუალოდ აქემენიანთა სატრაპიებში იბეგრებოდნენ, ხოლო კოლხეთი ნებაყოფლობითი ძღვნით ინარჩუნებდა ავტონომიას' },
      { en: 'Darius I relocated all Colchians to Athens', ka: 'დარიოს I-მა ყველა კოლხი ათენში გადაასახლა' },
      { en: 'Herodotus describes the 11th-century Seljuk invasions', ka: 'ჰეროდოტე XI საუკუნის სელჩუკებს აღწერს' },
      { en: 'Colchis never engaged in external diplomacy', ka: 'კოლხეთს არავითარი საგარეო კონტაქტი არ ჰქონია' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Herodotus distinguishes southern Proto-Georgian populations inside Darius I’s regular tax satrapies from Colchis on the northern frontier.',
      ka: 'სასპერები და მოსხები უშუალოდ სატრაპიებში შედიოდნენ, კოლხეთის სამეფო კი იმპერიის საზღვარზე ნებაყოფლობითი ძღვნით არეგულირებდა ურთიერთობას.',
    },
  },
  {
    id: 'naec-hist-13',
    subjectId: 'history',
    sectionTag: { en: 'Sasanian Era · 1 pt', ka: 'სასანიანთა ხანა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'What consequence followed King Gurgen’s 523 CE rebellion in Kartli against Sasanian Shah Kavadh I?',
      ka: 'რა შედეგი მოჰყვა 523 წელს ქართლის მეფე გურგენის აჯანყებას სასანიანთა ირანის წინააღმდეგ?',
    },
    options: [
      { en: 'Sasanian Iran soon abolished the Iberian monarchy and governed Tbilisi via a Persian Marzpan until 588 CE', ka: 'ირანმა თანდათან გააუქმა მეფობა ქართლში და თბილისში სპარსელი მარზპანი დასვა 588 წლამდე' },
      { en: 'Kartli conquered Persia and installed Shapur I', ka: 'ქართლმა დაიპყრო სპარსეთი' },
      { en: 'The Treaty of Georgievsk was signed immediately', ka: 'დაიდო გეორგიევსკის ტრაქტატი' },
      { en: 'Constantine moved the capital from Rome to Mtskheta', ka: 'კონსტანტინემ დედაქალაქი მცხეთაში გადმოიტანა' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'After Gurgen fled to Byzantium, Sasanian rulers dismantled the royal throne in Kartli and ruled through Marzpans until nobles restored the Principate (Erismtavroba) under Guaram I.',
      ka: 'გურგენის აჯანყების დამარცხების შემდეგ სასანიანებმა ქართლში მეფობა გააუქმეს (მარზპანობა), სანამ 588 წელს გუარამ I არ გახდა ერისმთავარი.',
    },
  },
  {
    id: 'naec-hist-14',
    subjectId: 'history',
    sectionTag: { en: 'Hellenism · 1 pt', ka: 'ელინიზმი · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which pair correctly matches a post-Alexander Hellenistic kingdom with its ruling Diadochi dynasty?',
      ka: 'რომელი წყვილი ასახავს სწორად დიადოქოსების მიერ შექმნილ ელინისტურ სახელმწიფოსა და მმართველ დინასტიას?',
    },
    options: [
      { en: 'Egypt — Ptolemies (Alexandria); Syria & Iran — Seleucids', ka: 'ეგვიპტე — პტოლემეები (ალექსანდრია); სირია და ირანი — სელევკიდები' },
      { en: 'Rome — Julius Caesar; Babylon — Hammurabi', ka: 'რომი — კეისარი; ბაბილონი — ხამურაბი' },
      { en: 'Athens — Pericles; Kartli — Bagrationi', ka: 'ათენი — პერიკლე; ქართლი — ბაგრატიონები' },
      { en: 'Carthage — Hannibal; Sparta — Lycurgus', ka: 'კართაგენი — ჰანიბალი; სპარტა — ლიკურგე' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'After 323 BCE, Ptolemy I founded the Ptolemaic dynasty in Egypt, Seleucus I established the Seleucid Empire across Syria–Persia, and Antigonids held Macedon.',
      ka: 'ალექსანდრეს გარდაცვალების შემდეგ პტოლემემ ეგვიპტე ჩაიბარა, სელევკოსმა — სირია-შუამდინარეთი-ირანი, ანტიგონიდებმა — მაკედონია.',
    },
  },
  {
    id: 'naec-hist-15',
    subjectId: 'history',
    sectionTag: { en: 'Roman Crisis · 1 pt', ka: 'რომის ისტორია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Why did Julius Caesar’s crossing of the Rubicon River in 49 BCE trigger civil war against Pompey and the Senate?',
      ka: 'რატომ გამოიწვია 49 წელს იულიუს კეისრის მიერ მდინარე რუბიკონის გადალახვამ სამოქალაქო ომი?',
    },
    options: [
      { en: 'Roman law forbade generals from bringing armed legions south across Italy’s border into Rome’s heartland', ka: 'რომაული კანონით სარდალს ეკრძალებოდა შეიარაღებული ლეგიონებით რუბიკონის საზღვრის გადმოლახვა იტალიაში' },
      { en: 'The Rubicon was the border with Sasanian Persia', ka: 'რუბიკონი სასანიანთა ირანის საზღვარი იყო' },
      { en: 'It violated the Treaty of Kadesh', ka: 'დაირღვა კადეშის ხელშეკრულება' },
      { en: 'Caesar crossed to flee Hannibal’s elephants', ka: 'კეისარი ჰანიბალის ჯარს გაექცა' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Crossing the Rubicon with his Gallic veterans ("alea iacta est") defied the Senate’s ultimatum to disband his army, sparking civil war with Pompey.',
      ka: 'ლეგიონებით რუბიკონის გადალახვა სენატის წინააღმდეგ ღია აჯანყებასა და ძალაუფლებისთვის სამოქალაქო ომს ნიშნავდა.',
    },
  },
  {
    id: 'naec-hist-16',
    subjectId: 'history',
    sectionTag: { en: 'Late Antiquity · 1 pt', ka: 'გვიანანტიკური ხანა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which two dates mark (1) the permanent East–West split of the Roman Empire under Theodosius I’s heirs, and (2) the deposition of the last Western Roman emperor Romulus Augustulus?',
      ka: 'რომელი ორი თარიღი აღნიშნავს რომის იმპერიის საბოლოო გაყოფასა და დასავლეთ რომის იმპერიის დაცემას?',
    },
    options: [
      { en: '395 CE and 476 CE', ka: '395 წელი და 476 წელი' },
      { en: '27 BCE and 313 CE', ka: 'ძვ. წ. 27 და ახ. წ. 313 წწ.' },
      { en: '65 BCE and 146 BCE', ka: 'ძვ. წ. 65 და ძვ. წ. 146 წწ.' },
      { en: '509 BCE and 330 CE', ka: 'ძვ. წ. 509 და ახ. წ. 330 წწ.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Rome permanently split in 395 CE upon Theodosius I’s death; Odoacer deposed Romulus Augustulus in 476 CE, while Eastern Rome (Byzantium) lasted until 1453.',
      ka: '395 წელს თეოდოსიუს I-ის სიკვდილის შემდეგ იმპერია ორად გაიყო, ხოლო 476 წელს ოდოაკრმა დაამხო დასავლეთ რომის ბოლო იმპერატორი.',
    },
  },

  // ===================== NAEC GEORGIAN LANGUAGE & LITERATURE EXPANSION (8) =====================
  {
    id: 'naec-lit-9',
    subjectId: 'literature',
    sectionTag: { en: 'Hagiography · 2 pts', ka: 'ჰაგიოგრაფია · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '„ოდეს ყოფილ არს აქამომდე, თუმცა მამათა და დედათა ერთად ეჭამა პური?!“ (იაკობ ცურტაველი, „შუშანიკის წამება“, თავი V)',
      ka: '„ოდეს ყოფილ არს აქამომდე, თუმცა მამათა და დედათა ერთად ეჭამა პური?!“ (იაკობ ცურტაველი, „შუშანიკის წამება“, თავი V)',
    },
    prompt: {
      en: 'Why does Queen Shushanik utter this rhetorical question during the palace banquet in Chapter V?',
      ka: 'რა არის შუშანიკის ამ რიტორიკული შეკითხვის ნამდვილი მიზეზი V თავში („შუშანიკის წამება“)?',
    },
    options: [
      { en: 'She uses traditional dining etiquette as a dignified pretext to avoid sharing table fellowship with apostate Varsken', ka: 'იგი ძველ წეს-ჩვეულებას იშველიებს, რათა ქრისტიანობის უარმყოფელ ვარსქენთან ერთად პურობას აარიდოს თავი' },
      { en: 'She genuinely forgets who Jojik’s wife is', ka: 'მას ჯოჯიკის მეუღლის ვინაობა დაავიწყდა' },
      { en: 'She demands that Jakob cook a separate banquet', ka: 'იგი იაკობს სხვა სუფრის გაშლას სთხოვს' },
      { en: 'She wishes to convert guests to Zoroastrianism', ka: 'მას სტუმრების გამაზდეანება სურს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Shushanik had entered the palace only out of respect for Jojik’s family; when offered wine at Varsken’s apostate banquet, she breaks the cup rather than compromise her faith.',
      ka: 'შუშანიკმა იცის, რომ მოღალატესთან თანამეინახეობა რწმენის კომპრომისია, ამიტომ ეტიკეტი მოჰყავს საბაბად და უარს ამბობს ნადიმზე.',
    },
  },
  {
    id: 'naec-lit-10',
    subjectId: 'literature',
    sectionTag: { en: 'Hagiography · 1 pt', ka: 'ჰაგიოგრაფია · 1 ქულა' },
    points: 1,
    sourceExcerpt: {
      en: '„რამეთუ ვითარცა ლერწამნი ქართაგან ძლიერთა ირყეოდეს...“ (იოვანე საბანისძე, „აბო თბილელის წამება“, თავი I)',
      ka: '„რამეთუ ვითარცა ლერწამნი ქართაგან ძლიერთა ირყეოდეს...“ (იოვანე საბანისძე, „აბო თბილელის წამება“, თავი I)',
    },
    prompt: {
      en: 'Who are compared to "reeds shaken by fierce winds" in Chapter I of "Martyrdom of Abo"?',
      ka: 'ვის ადარებს იოვანე საბანისძე „ძლიერი ქარისგან შერყეულ ლერწმებს“ I თავში?',
    },
    options: [
      { en: 'Faint-hearted Georgians who wavered in their Christian faith out of fear or opportunism under Arab rule', ka: 'შიშისა და გამორჩენის გამო რწმენაში მერყევ ქართველებს არაბთა ბატონობის ქვეშ' },
      { en: 'Roman soldiers under Pompey', ka: 'პომპეუსის რომაელ ჯარისკაცებს' },
      { en: 'The monks of Shatberdi', ka: 'შატბერდის ბერებს' },
      { en: 'Abo and Catholicos Samoel', ka: 'აბოსა და კათალიკოს სამოელს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sabanisdze uses the biblical reed simile to warn countrymen against losing spiritual resolve under Abbasid occupation—contrasting them with steadfast Arab convert Abo.',
      ka: 'საბანისძე მკაცრად აკრიტიკებს მერყევ თანამემამულეებს და მათ საპირწონედ სწორედ არაბი აბოს სიმტკიცეს სახავს მაგალითად.',
    },
  },
  {
    id: 'naec-lit-11',
    subjectId: 'literature',
    sectionTag: { en: 'Hagiography · 2 pts', ka: 'ჰაგიოგრაფია · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '„ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების.“ (გიორგი მერჩულე)',
      ka: '„ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების.“ (გიორგი მერჩულე)',
    },
    prompt: {
      en: 'What core principle of national identity did Giorgi Merchule articulate in this 951 CE passage?',
      ka: 'ეროვნული თვითშეგნების რა მთავარი პრინციპი ჩამოაყალიბა გიორგი მერჩულემ 951 წელს დაწერილ ამ სიტყვებში?',
    },
    options: [
      { en: 'Shared Georgian language and Christian liturgy unite all Georgian lands spiritually beyond fragmented feudal borders', ka: 'ქართული ენა და ქართულენოვანი ღვთისმსახურება აერთიანებს მთელ საქართველოს ფეოდალური დაქუცმაცებულობის მიღმა' },
      { en: 'Only Tbilisi may hold church services', ka: 'წირვა მხოლოდ თბილისში უნდა შესრულდეს' },
      { en: 'Georgian should be replaced by Aramaic', ka: 'ქართული არამეულით უნდა შეიცვალოს' },
      { en: 'Monasteries must not copy manuscripts', ka: 'მონასტრებმა წიგნები არ უნდა გადაწერონ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Merchule’s definition framed Georgia ("Kartli") as a cultural-linguistic community spanning both eastern and western regions.',
      ka: 'მერჩულემ ქართული ენა და კულტურული ერთიანობა პოლიტიკურ დაყოფაზე მაღლა დააყენა.',
    },
  },
  {
    id: 'naec-lit-12',
    subjectId: 'literature',
    sectionTag: { en: 'Old Georgian Lexicon · 1 pt', ka: 'ძველი ლექსიკა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In Old Georgian hagiographic texts, what do the paired words „მარტჳლი“ and „მტარვალი“ signify respectively?',
      ka: 'რას ნიშნავს ჰაგიოგრაფიულ ძეგლებში სიტყვები „მარტჳლი“ და „მტარვალი“?',
    },
    options: [
      { en: '„მარტჳლი“ = martyr / witness of faith; „მტარვალი“ = executioner / cruel tyrant', ka: '„მარტჳლი“ = მოწამე, რწმენისთვის თავდადებული; „მტარვალი“ = ჯალათი, მჩაგვრელი' },
      { en: '„მარტჳლი“ = royal palace; „მტარვალი“ = perfumer', ka: '„მარტჳლი“ = სასახლე; „მტარვალი“ = მენელსაცხებლე' },
      { en: 'Both mean bishop', ka: 'ორივე ეპისკოპოსს ნიშნავს' },
      { en: 'Both mean hermit cell', ka: 'ორივე სენაკს ნიშნავს' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In "Abo of Tbilisi" and "Shushanik", „მარტჳლი“ derives from Greek martys (witness/martyr) while „მტარვალი“ refers to the brutal persecutor or executioner.',
      ka: '„მარტვილი“ (ბერძნ. მოწმე/მოწამე) წმინდანს აღნიშნავს, ხოლო „მტარვალი“ — დამსჯელ ჯალათსა და მჩაგვრელს.',
    },
  },
  {
    id: 'naec-lit-13',
    subjectId: 'literature',
    sectionTag: { en: 'Phonetics & Declension · 1 pt', ka: 'ფონეტიკა და მორფოლოგია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which option contains NO errors in noun syncope (კუმშვა) and truncation (კვეცა)?',
      ka: 'რომელ რიგშია უშეცდომოდ ნაწარმოები ყველა სიტყვის ნათესაობითი ბრუნვა?',
    },
    options: [
      { en: 'ქარხნის, ფანჯრის, მამულის, შოთას, წყაროსი', ka: 'ქარხნის, ფანჯრის, მამულის, შოთას, წყაროსი' },
      { en: 'ქარხანის, ფანჯარას, მამლის, შოთის, წყარის', ka: 'ქარხანის, ფანჯარას, მამლის, შოთის, წყარის' },
      { en: 'ქარხნის, ფანჯრის, მამულის, შოთის, წყაროსი', ka: 'ქარხნის, ფანჯრის, მამულის, შოთის, წყაროსი' },
      { en: 'ქარხნისი, ფანჯრისი, მამულისი, შოთასი, წყაროის', ka: 'ქარხნისი, ფანჯრისი, მამულისი, შოთასი, წყაროის' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'ქარხანა→ქარხნის & ფანჯარა→ფანჯრის syncopate and truncate; მამული keeps უ (მამულის); proper name შოთა never truncates (შოთას); წყარო keeps -ო (წყაროსი).',
      ka: 'ქარხნის და ფანჯრის იკუმშება/იკვეცება; მამულის არ იკუმშება (უ); შოთას არ იკვეცება (საკუთარი სახელია); წყაროსი უკვეცელია (-ო).',
    },
  },
  {
    id: 'naec-lit-14',
    subjectId: 'literature',
    sectionTag: { en: 'Morphology · 1 pt', ka: 'მორფოლოგია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Select the completely grammatically correct Georgian verb cluster:',
      ka: 'აირჩიე ზმნების ორთოგრაფიულად სრულიად სწორი ჯგუფი:',
    },
    options: [
      { en: 'მას სთხოვა · მეგობარს ჰკითხა · წერილს სწერს · მოსწავლეებმა დაწერეს', ka: 'მას სთხოვა · მეგობარს ჰკითხა · წერილს სწერს · მოსწავლეებმა დაწერეს' },
      { en: 'მას თხოვა · მეგობარს სკითხა · წერილს ჰწერს · მოსწავლეებმა დაწერა', ka: 'მას თხოვა · მეგობარს სკითხა · წერილს ჰწერს · მოსწავლეებმა დაწერა' },
      { en: 'მას ჰთხოვა · მეგობარს კითხა · წერილს წერს (მას!) · მოსწავლეები დაწერეს', ka: 'მას ჰთხოვა · მეგობარს კითხა · წერილს წერს (მას!) · მოსწავლეები დაწერეს' },
      { en: 'მას სთხოვეს · მეგობარმა ჰკითხა (თვითონ) · ჰყავს წიგნი', ka: 'მას სთხოვეს · მეგობარმა ჰკითხა (თვითონ) · ჰყავს წიგნი' },
    ],
    correctIndex: 0,
    explanation: {
      en: '„სთხოვა“ (ს- before თ), „ჰკითხა“ (ჰ- before კ), „სწერს“ (ს- before წ with indirect object), and animate plural ergative „მოსწავლეებმა დაწერეს“ are all exact.',
      ka: 'ს- წერს „თ“-სა და „წ“-ს წინ (სთხოვა, სწერს), ჰ- — „კ“-ს წინ (ჰკითხა), სულიერი მრავლობითი სუბიექტი კი ითხოვს „დაწერეს“-ს.',
    },
  },
  {
    id: 'naec-lit-15',
    subjectId: 'literature',
    sectionTag: { en: 'NAEC Text Editing · 2 pts', ka: 'NAEC ტექსტის რედაქტირება · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '„ისტორიულ მუზეუმში გამოფენამ ადგილი ჰქონდა გუშინ სადაც მრავალი ძველი ხელნაწერები იყვნენ წარმოდგენილი.“',
      ka: '„ისტორიულ მუზეუმში გამოფენამ ადგილი ჰქონდა გუშინ სადაც მრავალი ძველი ხელნაწერები იყვნენ წარმოდგენილი.“',
    },
    prompt: {
      en: 'Which fully edited version fixes every stylistic, syntactic, and punctuation mistake in this NAEC excerpt?',
      ka: 'რომელ ვარიანტშია გამართული მოცემული NAEC წინადადების ყველა სტილისტური, სინტაქსური და პუნქტუაციური ხარვეზი?',
    },
    options: [
      { en: '„ისტორიულ მუზეუმში გუშინ გამოფენა გაიმართა, სადაც მრავალი ძველი ხელნაწერი იყო წარმოდგენილი.“', ka: '„ისტორიულ მუზეუმში გუშინ გამოფენა გაიმართა, სადაც მრავალი ძველი ხელნაწერი იყო წარმოდგენილი.“' },
      { en: '„ისტორიულ მუზეუმში გამოფენამ გაიმართა, სადაც მრავალი ძველი ხელნაწერები იყო წარმოდგენილი.“', ka: '„ისტორიულ მუზეუმში გამოფენამ გაიმართა, სადაც მრავალი ძველი ხელნაწერები იყო წარმოდგენილი.“' },
      { en: '„ისტორიულ მუზეუმში გამოფენას ადგილი ჰქონდა, სადაც მრავალი ხელნაწერი იყვნენ.“', ka: '„ისტორიულ მუზეუმში გამოფენას ადგილი ჰქონდა, სადაც მრავალი ხელნაწერი იყვნენ.“' },
      { en: '„ისტორიულ მუზეუმში გამოფენა მოეწყო სადაც ბევრი ხელნაწერები გამოიფინა.“', ka: '„ისტორიულ მუზეუმში გამოფენა მოეწყო სადაც ბევრი ხელნაწერები გამოიფინა.“' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Four corrections applied: (1) Replace calque „ადგილი ჰქონდა“ with „გაიმართა“ and Nominative „გამოფენა“; (2) Comma before „სადაც“; (3) „მრავალი ძველი ხელნაწერი“ singular after quantifier; (4) Singular verb „იყო“.',
      ka: 'გასწორდა ოთხივე შეცდომა: კალკი „ადგილი ჰქონდა“ შეიცვალა „გაიმართა“-თი (სუბიექტი „გამოფენა“), დაისვა მძიმე „სადაც“-ის წინ, „მრავალი ხელნაწერი“ და ზმნა „იყო“ დადგა მხოლოობითში.',
    },
  },
  {
    id: 'naec-lit-16',
    subjectId: 'literature',
    sectionTag: { en: 'Syntax & Punctuation · 1 pt', ka: 'სინტაქსი და პუნქტუაცია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In which sentence are commas around the parenthetical phrase („ჩართული სიტყვა“) and subordinate conjunction placed accurately?',
      ka: 'რომელ წინადადებაშია უშეცდომოდ დასმული სასვენი ნიშნები ჩართულსა და ქვეწყობილ წინადადებასთან?',
    },
    options: [
      { en: 'ჩემი აზრით, აბო თბილელმა დაამტკიცა, რომ რწმენა ეთნიკურ წარმომავლობაზე მაღლა დგას.', ka: 'ჩემი აზრით, აბო თბილელმა დაამტკიცა, რომ რწმენა ეთნიკურ წარმომავლობაზე მაღლა დგას.' },
      { en: 'ჩემი აზრით აბო თბილელმა, დაამტკიცა რომ რწმენა მაღლა დგას.', ka: 'ჩემი აზრით აბო თბილელმა, დაამტკიცა რომ რწმენა მაღლა დგას.' },
      { en: 'ჩემი აზრით, აბო თბილელმა დაამტკიცა რომ, რწმენა მაღლა დგას.', ka: 'ჩემი აზრით, აბო თბილელმა დაამტკიცა რომ, რწმენა მაღლა დგას.' },
      { en: 'აბო თბილელმა, ჩემი აზრით დაამტკიცა, რომ რწმენა, მაღლა დგას.', ka: 'აბო თბილელმა, ჩემი აზრით დაამტკიცა, რომ რწმენა, მაღლა დგას.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Parenthetical „ჩემი აზრით,“ takes a trailing comma, the comma precedes „რომ“ (never after it), and no comma splits Subject from Verb.',
      ka: 'ჩართული „ჩემი აზრით“ გამოიყოფა მძიმით, მძიმე იწერება „რომ“-ის წინ (და არა შემდეგ), ხოლო ქვემდებარე და შემასმენელი მძიმით არ იყოფა.',
    },
  },
];
