import type { NaecExamMeta, NaecQuestion, SubjectId } from '../types/talga';
import { EXPANSION_NAEC_QUESTIONS } from './expansionQuizzes';

export const NAEC_EXAMS: Record<SubjectId, NaecExamMeta> = {
  history: {
    subjectId: 'history',
    title: {
      en: 'NAEC Unified National Exam — History Practice Set',
      ka: 'ერთიანი ეროვნული გამოცდა (NAEC) — ისტორია',
    },
    officialMaxPoints: 60,
    officialDuration: {
      en: '2h 40m',
      ka: '2 სთ 40 წთ',
    },
    passingThresholdPct: 25,
    passingThresholdPoints: '> 15 / 60',
    practiceMinutes: 30,
    structureSummary: {
      en: 'Combines closed multiple-choice items, chronological ordering, primary chronicle source analysis, and historical cause-and-effect reasoning across Georgian and World history (Rome, Iran, Alexander & Ancient Civilizations).',
      ka: 'აერთიანებს დახურულ ტესტურ დავალებებს, ქრონოლოგიას, წყაროს ანალიზსა და მიზეზ-შედეგობრივ მსჯელობას საქართველოსა და მსოფლიო ისტორიაში (რომი, ირანი, ალექსანდრე, ძველი ცივილიზაციები).',
    },
  },
  math: {
    subjectId: 'math',
    title: {
      en: 'NAEC Unified National Exam — Mathematics Practice Set',
      ka: 'ერთიანი ეროვნული გამოცდა (NAEC) — მათემატიკა',
    },
    officialMaxPoints: 51,
    officialDuration: {
      en: '3h 00m',
      ka: '3 სთ 00 წთ',
    },
    passingThresholdPct: 20,
    passingThresholdPoints: '> 10.2 / 51',
    practiceMinutes: 25,
    structureSummary: {
      en: 'Mirrors NAEC closed test items (1 pt) and multi-step open-response problems (2 pts) covering algebra, functions, plane & solid geometry, trigonometry, and probability.',
      ka: 'ასახავს NAEC-ის დახურულ (1 ქულა) და მრავალნაბიჯიან ამოცანებს (2 ქულა) ალგებრაში, ფუნქციებში, გეომეტრიაში, ტრიგონომეტრიასა და ალბათობაში.',
    },
  },
  literature: {
    subjectId: 'literature',
    title: {
      en: 'NAEC Unified National Exam — Georgian Language & Literature',
      ka: 'ერთიანი ეროვნული გამოცდა (NAEC) — ქართული ენა და ლიტერატურა',
    },
    officialMaxPoints: 60,
    officialDuration: {
      en: '3h 00m',
      ka: '3 სთ 00 წთ',
    },
    passingThresholdPct: 25,
    passingThresholdPoints: '> 15 / 60',
    practiceMinutes: 30,
    structureSummary: {
      en: 'Features NAEC Text Editing (phonetics, morphology, syntax, punctuation), Old Georgian Hagiography (Shushanik, Abo, Grigol Khandzteli), and classical literary comprehension.',
      ka: 'მოიცავს NAEC-ის ტექსტის რედაქტირებას (ფონეტიკა, მორფოლოგია, სინტაქსი, პუნქტუაცია), ძველ ქართულ ჰაგიოგრაფიასა და კლასიკური ტექსტების გააზრებას.',
    },
  },
};

export const NAEC_QUESTIONS: NaecQuestion[] = [
  // ===================== NAEC HISTORY (8) =====================
  {
    id: 'naec-hist-1',
    subjectId: 'history',
    sectionTag: { en: 'Chronology · 1 pt', ka: 'ქრონოლოგია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Arrange the following events in chronological order from earliest to latest: (I) Battle of Didgori, (II) Peace of Amasya, (III) Treaty of Georgievsk, (IV) Ruis-Urbnisi Church Council.',
      ka: 'დაალაგე მოვლენები ქრონოლოგიურად უძველესიდან უახლესისკენ: (I) დიდგორის ბრძოლა, (II) ამასიის ზავი, (III) გეორგიევსკის ტრაქტატი, (IV) რუის-ურბნისის საეკლესიო კრება.',
    },
    options: [
      { en: 'IV → I → II → III', ka: 'IV → I → II → III' },
      { en: 'I → IV → II → III', ka: 'I → IV → II → III' },
      { en: 'IV → II → I → III', ka: 'IV → II → I → III' },
      { en: 'I → II → IV → III', ka: 'I → II → IV → III' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Ruis-Urbnisi took place in 1103 (IV), the Battle of Didgori in 1121 (I), the Ottoman–Safavid Peace of Amasya dividing Georgia in 1555 (II), and the Treaty of Georgievsk in 1783 (III).',
      ka: 'რუის-ურბნისის კრება გაიმართა 1103 წელს (IV), დიდგორის ბრძოლა — 1121 წელს (I), ამასიის ზავი — 1555 წელს (II), ხოლო გეორგიევსკის ტრაქტატი — 1783 წელს (III).',
    },
  },
  {
    id: 'naec-hist-2',
    subjectId: 'history',
    sectionTag: { en: 'Source Analysis · 2 pts', ka: 'წყაროს ანალიზი · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '"And he built a monastery near Kutaisi, naming it Gelati, and gathered men skilled in all wisdom and philosophy so it might become a second Jerusalem and another Athens."',
      ka: '„და აღაშენა მონასტერი ქუთათისის ახლოს, გელათად წოდებული, და შეკრიბა კაცნი პატიოსანნი და ყოვლითა სიბრძნითა განათლებულნი, ვითარცა მეორე იერუსალიმი და სხვა ათენი.“',
    },
    prompt: {
      en: 'Based on the chronicle excerpt, what dual cultural ambition did the royal founder pursue by establishing this center in 1106?',
      ka: 'წყაროს ფრაგმენტის მიხედვით, რა ორმაგი კულტურული მიზანი ჰქონდა მონარქს 1106 წელს ამ ცენტრის დაარსებით?',
    },
    options: [
      {
        en: 'Combining Orthodox spiritual authority ("second Jerusalem") with classical secular philosophy and science ("new Athens")',
        ka: 'მართლმადიდებლური სულიერი ცენტრის („მეორე იერუსალიმი“) და ანტიკურ-მეცნიერული განათლების („სხვა ათენი“) შერწყმა',
      },
      {
        en: 'Replacing Georgian with Greek as the sole administrative language of Kartli',
        ka: 'ქართული ენის სრულად ჩანაცვლება ბერძნულით სახელმწიფო მმართველობაში',
      },
      {
        en: 'Building a coastal fortress to house Milesian Black Sea merchants',
        ka: 'შავიზღვისპირა სავაჭრო კოლონიის გამაგრება მილეტელი ვაჭრებისთვის',
      },
      {
        en: 'Drafting the 1921 Constitution of the Democratic Republic',
        ka: '1921 წლის დემოკრატიული რესპუბლიკის კონსტიტუციის მომზადება',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'David IV envisioned Gelati Academy as both an ecclesiastical pillar ("Jerusalem") and a hub of Neoplatonic philosophy, astronomy, and rhetoric ("Athens").',
      ka: 'დავით IV-მ გელათი ჩაიფიქრა როგორც სასულიერო ცენტრი („იერუსალიმი“) და ფილოსოფიურ-სამეცნიერო აკადემია („ათენი“).',
    },
  },
  {
    id: 'naec-hist-3',
    subjectId: 'history',
    sectionTag: { en: 'World & Georgian History · 1 pt', ka: 'მსოფლიო და საქართველოს ისტორია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which Roman general led campaigns into Iberia (against King Artoces) and Colchis in 65 BCE during the Third Mithridatic War?',
      ka: 'რომელმა რომაელმა სარდალმა ილაშქრა იბერიასა (მეფე არტაგის წინააღმდეგ) და კოლხეთში ძვ. წ. 65 წელს?',
    },
    options: [
      { en: 'Julius Caesar', ka: 'იულიუს კეისარი' },
      { en: 'Gnaeus Pompeius Magnus (Pompey)', ka: 'გნეუს პომპეუს მაგნუსი' },
      { en: 'Marcus Antonius', ka: 'მარკუს ანტონიუსი' },
      { en: 'Emperor Hadrian', ka: 'იმპერატორი ადრიანე' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In 65 BCE, Pompey defeated King Artoces of Iberia and marched through Colchis to the Black Sea, integrating both kingdoms into Rome’s sphere of alliances.',
      ka: 'ძვ. წ. 65 წელს პომპეუსმა ილაშქრა ქართლში მეფე არტაგის წინააღმდეგ, გადავიდა კოლხეთში და რომის მოკავშირეებად აქცია ეს სამეფოები.',
    },
  },
  {
    id: 'naec-hist-4',
    subjectId: 'history',
    sectionTag: { en: 'Georgian History · 1 pt', ka: 'საქართველოს ისტორია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which administrative innovation did King Vakhtang VI introduce in Kartli at the start of the 18th century?',
      ka: 'რომელი კულტურული და სამართლებრივი სიახლე განახორციელა ვახტანგ VI-მ XVIII საუკუნის დასაწყისში ქართლში?',
    },
    options: [
      {
        en: 'Founded the first Georgian printing press in Tbilisi (1709) and compiled the Law Code (Dasturlamali)',
        ka: 'დააარსა თბილისის პირველი სტამბა (1709) და შეადგინა სამართლის წიგნი („დასტურლამალი“)',
      },
      {
        en: 'Signed the Peace of Georgievsk with Catherine II',
        ka: 'ხელი მოაწერა გეორგიევსკის ტრაქტატს ეკატერინე II-სთან',
      },
      {
        en: 'Abolished serfdom in western Georgia in 1865',
        ka: 'გააუქმა ბატონყმობა დასავლეთ საქართველოში 1865 წელს',
      },
      {
        en: 'Won the Battle of Shamkor in 1195',
        ka: 'მოიგო შამქორის ბრძოლა 1195 წელს',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In 1709 Vakhtang VI opened Tbilisi’s first printing house (printing "The Knight in the Panther’s Skin" in 1712) and systematized Georgian law.',
      ka: 'ვახტანგ VI-მ 1709 წელს თბილისში დააარსა სტამბა (1712 წელს დაიბეჭდა „ვეფხისტყაოსანი“) და შეადგინა კანონთა კრებული.',
    },
  },
  {
    id: 'naec-hist-5',
    subjectId: 'history',
    sectionTag: { en: 'World History · 1 pt', ka: 'მსოფლიო ისტორია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which 1648 settlement ended the Thirty Years’ War and established the principle of state sovereignty in Europe?',
      ka: 'რომელმა 1648 წლის ზავმა დაასრულა ოცდაათწლიანი ომი და დაამკვიდრა სახელმწიფოთა სუვერენიტეტის პრინციპი ევროპაში?',
    },
    options: [
      { en: 'Congress of Vienna', ka: 'ვენის კონგრესი' },
      { en: 'Peace of Westphalia', ka: 'ვესტფალიის ზავი' },
      { en: 'Treaty of Versailles', ka: 'ვერსალის ზავი' },
      { en: 'Peace of Augsburg', ka: 'აუგსბურგის რელიგიური ზავი' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Peace of Westphalia (1648) ended the Thirty Years’ War and anchored modern international relations around territorial sovereignty.',
      ka: '1648 წლის ვესტფალიის ზავმა დაასრულა ოცდაათწლიანი ომი და საფუძველი ჩაუყარა სუვერენულ სახელმწიფოთა სისტემას.',
    },
  },
  {
    id: 'naec-hist-6',
    subjectId: 'history',
    sectionTag: { en: 'Source Analysis · 2 pts', ka: 'წყაროს ანალიზი · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '"Every citizen of the Democratic Republic of Georgia, regardless of gender, nationality, or faith, enjoys equal political rights and the secret ballot at age twenty."',
      ka: '„საქართველოს დემოკრატიული რესპუბლიკის ყოველი მოქალაქე, განურჩევლად სქესისა, ეროვნებისა და სარწმუნოებისა, სარგებლობს თანასწორი საარჩევნო უფლებით 20 წლის ასაკიდან.“',
    },
    prompt: {
      en: 'Which landmark historical milestone does this constitutional principle reflect?',
      ka: 'რომელ ისტორიულ მოვლენას ასახავს ეს კონსტიტუციური პრინციპი?',
    },
    options: [
      {
        en: 'The First Republic of Georgia (1918–1921), among the earliest parliamentary democracies granting universal women’s suffrage',
        ka: 'საქართველოს პირველ დემოკრატიულ რესპუბლიკას (1918–1921), რომელმაც ერთ-ერთმა პირველმა მიანიჭა ქალებს საარჩევნო უფლება',
      },
      {
        en: 'The Treaty of Georgievsk signed in 1783',
        ka: '1783 წლის გეორგიევსკის ტრაქტატს',
      },
      {
        en: 'The Council of Ruis-Urbnisi under David IV',
        ka: 'რუის-ურბნისის საეკლესიო კრებას',
      },
      {
        en: 'The administrative division of Iberia under Pharnavaz I',
        ka: 'ფარნავაზ I-ის საერისთავოების რეფორმას',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In the 1919 Constituent Assembly elections, 5 women were elected as MPs under universal suffrage—making Georgia’s First Republic a pioneer of European democracy.',
      ka: '1919 წლის დამფუძნებელი კრების არჩევნებში საყოველთაო უფლებით 5 ქალი დეპუტატი აირჩიეს, რაც იმ დროისთვის მოწინავე დემოკრატიული მიღწევა იყო.',
    },
  },
  {
    id: 'naec-hist-7',
    subjectId: 'history',
    sectionTag: { en: 'Argumentative Reasoning · 2 pts', ka: 'ისტორიული მსჯელობა · 2 ქულა' },
    points: 2,
    prompt: {
      en: 'Why did Queen Tamar’s victory at the Battle of Basian (1202) hold major strategic significance across Anatolia and the Caucasus?',
      ka: 'რა სტრატეგიული მნიშვნელობა ჰქონდა თამარ მეფის ეპოქაში ბასიანის ბრძოლაში (1202) გამარჯვებას?',
    },
    options: [
      {
        en: 'It halted the Sultanate of Rum’s northern offensive and secured Georgian influence over neighboring Anatolian trade corridors',
        ka: 'შეაჩერა რუმის სულთანატის ჩრდილოეთით წინსვლა და განამტკიცა საქართველოს ჰეგემონია კავკასიასა და ანატოლიის სავაჭრო გზებზე',
      },
      {
        en: 'It resulted in the immediate expulsion of Mongol armies from Tbilisi',
        ka: 'გამოიწვია მონღოლთა ჯარების განდევნა თბილისიდან',
      },
      {
        en: 'It marked the reunification of Kartli and Kakheti under Erekle II',
        ka: 'დაუდო სათავე ქართლ-კახეთის გაერთიანებას ერეკლე II-ის დროს',
      },
      {
        en: 'It dissolved the Byzantine Empire in 1202',
        ka: 'დაშალა ბიზანტიის იმპერია 1202 წელს',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Defeating Sultan Rukn al-Din of Rum at Basian (1202) confirmed Georgia’s military supremacy and enabled Tamar to sponsor the creation of the Empire of Trebizond in 1204.',
      ka: 'რუმის სულთან რუქნ ად-დინის დამარცხებამ ბასიანთან (1202) უზრუნველყო საქართველოს უსაფრთხოება და ტრაპიზონის იმპერიის შექმნა (1204).',
    },
  },
  {
    id: 'naec-hist-8',
    subjectId: 'history',
    sectionTag: { en: '20th Century · 1 pt', ka: 'XX საუკუნე · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'What was the primary goal of the 1924 August Uprising in Georgia?',
      ka: 'რა იყო 1924 წლის აგვისტოს აჯანყების მთავარი მიზანი საქართველოში?',
    },
    options: [
      {
        en: 'Restoring Georgia’s independence from Soviet Bolshevik occupation',
        ka: 'საქართველოს დამოუკიდებლობის აღდგენა საბჭოთა ბოლშევიკური ოკუპაციისგან',
      },
      {
        en: 'Signing a military pact with the Ottoman Empire',
        ka: 'სამხედრო კავშირის გაფორმება ოსმალეთის იმპერიასთან',
      },
      {
        en: 'Establishing Tbilisi State University',
        ka: 'თბილისის სახელმწიფო უნივერსიტეტის გახსნა',
      },
      {
        en: 'Enacting the 1864 Peasant Reform',
        ka: '1864 წლის საგლეხო რეფორმის გატარება',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Led by the Committee for Independence (including Kakutsa Cholokashvili), the 1924 August Uprising sought to overthrow Soviet rule and restore the 1918 Republic.',
      ka: 'დამოუკიდებლობის კომიტეტისა და ქაქუცა ჩოლოყაშვილის მონაწილეობით 1924 წლის აჯანყება მიზნად ისახავდა საბჭოთა რეჟიმისგან გათავისუფლებას.',
    },
  },

  // ===================== NAEC MATHEMATICS (8) =====================
  {
    id: 'naec-math-1',
    subjectId: 'math',
    sectionTag: { en: 'Algebra · 1 pt', ka: 'ალგებრა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Find the sum of all integer solutions to the inequality x² - 5x - 6 ≤ 0.',
      ka: 'იპოვე x² - 5x - 6 ≤ 0 უტოლობის ყველა მთელ ამონახსნთა ჯამი.',
    },
    options: [
      { en: '15', ka: '15' },
      { en: '20', ka: '20' },
      { en: '21', ka: '21' },
      { en: '14', ka: '14' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Factoring gives (x - 6)(x + 1) ≤ 0, so x ∈ [-1, 6]. The integers are -1, 0, 1, 2, 3, 4, 5, 6, whose sum is -1 + 0 + 1 + 2 + 3 + 4 + 5 + 6 = 20.',
      ka: 'მამრავლებად დაშლით: (x - 6)(x + 1) ≤ 0 ⇒ x ∈ [-1; 6]. მთელი რიცხვებია -1, 0, 1, 2, 3, 4, 5, 6, მათი ჯამია 20.',
    },
  },
  {
    id: 'naec-math-2',
    subjectId: 'math',
    sectionTag: { en: 'Arithmetic Progression · 1 pt', ka: 'პროგრესია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In an arithmetic progression (aₙ), a₃ = 11 and a₇ = 23. What is the first term a₁?',
      ka: 'არითმეტიკულ პროგრესიაში a₃ = 11 და a₇ = 23. იპოვე პირველი წევრი a₁.',
    },
    options: [
      { en: '3', ka: '3' },
      { en: '5', ka: '5' },
      { en: '7', ka: '7' },
      { en: '2', ka: '2' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Common difference d = (a₇ - a₃) / (7 - 3) = (23 - 11) / 4 = 3. Then a₁ = a₃ - 2d = 11 - 6 = 5.',
      ka: 'სხვაობა d = (23 - 11) / 4 = 3. მაშინ a₁ = a₃ - 2d = 11 - 6 = 5.',
    },
  },
  {
    id: 'naec-math-3',
    subjectId: 'math',
    sectionTag: { en: 'Plane Geometry · 1 pt', ka: 'პლანიმეტრია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In a right triangle, the legs have lengths 6 cm and 8 cm. What is the length of the median drawn to the hypotenuse?',
      ka: 'მართკუთხა სამკუთხედის კათეტებია 6 სმ და 8 სმ. რას უდრის ჰიპოტენუზაზე გავლებული მედიანის სიგრძე?',
    },
    options: [
      { en: '10 cm', ka: '10 სმ' },
      { en: '5 cm', ka: '5 სმ' },
      { en: '4.8 cm', ka: '4.8 სმ' },
      { en: '7 cm', ka: '7 სმ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'By Pythagoras, hypotenuse c = √(6² + 8²) = 10 cm. The median to the hypotenuse of a right triangle equals half the hypotenuse: 10 / 2 = 5 cm.',
      ka: 'პითაგორას თეორემით ჰიპოტენუზა c = √(36 + 64) = 10 სმ. ჰიპოტენუზაზე გავლებული მედიანა მისი ნახევარია: 10 / 2 = 5 სმ.',
    },
  },
  {
    id: 'naec-math-4',
    subjectId: 'math',
    sectionTag: { en: 'Probability · 1 pt', ka: 'ალბათობა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'A box contains 4 blue pens and 6 black pens. Two pens are drawn at random without replacement. What is the probability that both are blue?',
      ka: 'ყუთში 4 ლურჯი და 6 შავი კალამია. შემთხვევით, დაუბრუნებლად ამოიღეს 2 კალამი. რა არის ალბათობა იმისა, რომ ორივე ლურჯია?',
    },
    options: [
      { en: '2 / 15', ka: '2 / 15' },
      { en: '4 / 25', ka: '4 / 25' },
      { en: '1 / 5', ka: '1 / 5' },
      { en: '2 / 5', ka: '2 / 5' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'P = (4/10) × (3/9) = 12 / 90 = 2 / 15.',
      ka: 'P = (4/10) × (3/9) = 12 / 90 = 2 / 15.',
    },
  },
  {
    id: 'naec-math-5',
    subjectId: 'math',
    sectionTag: { en: 'Trigonometry · 1 pt', ka: 'ტრიგონომეტრია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'If sin(α) = 3/5 and π/2 < α < π, what is cos(α)?',
      ka: 'თუ sin(α) = 3/5 და π/2 < α < π, რას უდრის cos(α)?',
    },
    options: [
      { en: '4 / 5', ka: '4 / 5' },
      { en: '-4 / 5', ka: '-4 / 5' },
      { en: '-3 / 4', ka: '-3 / 4' },
      { en: '3 / 5', ka: '3 / 5' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Since sin²(α) + cos²(α) = 1, cos²(α) = 1 - 9/25 = 16/25. In Quadrant II (π/2 < α < π), cosine is negative, so cos(α) = -4/5.',
      ka: 'cos²(α) = 1 - 9/25 = 16/25. II მეოთხედში კოსინუსი უარყოფითია, ამიტომ cos(α) = -4/5.',
    },
  },
  {
    id: 'naec-math-6',
    subjectId: 'math',
    sectionTag: { en: 'Logarithms · 1 pt', ka: 'ლოგარითმები · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Solve for x: log₂(x - 1) + log₂(3) = log₂(15).',
      ka: 'ამოხსენი განტოლება: log₂(x - 1) + log₂(3) = log₂(15).',
    },
    options: [
      { en: 'x = 4', ka: 'x = 4' },
      { en: 'x = 6', ka: 'x = 6' },
      { en: 'x = 5', ka: 'x = 5' },
      { en: 'x = 12', ka: 'x = 12' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Domain requires x > 1. Combining logs gives log₂(3(x - 1)) = log₂(15) ⇒ 3x - 3 = 15 ⇒ x = 6.',
      ka: 'განსაზღვრის არეა x > 1. log₂(3(x - 1)) = log₂(15) ⇒ 3(x - 1) = 15 ⇒ x = 6.',
    },
  },
  {
    id: 'naec-math-7',
    subjectId: 'math',
    sectionTag: { en: 'NAEC Open Problem · 2 pts', ka: 'NAEC ღია ამოცანა · 2 ქულა' },
    points: 2,
    prompt: {
      en: 'For what values of parameter k does the equation x² - kx + (k + 3) = 0 have exactly one real root?',
      ka: 'k პარამეტრის რა მნიშვნელობებისთვის აქვს x² - kx + (k + 3) = 0 განტოლებას ზუსტად ერთი ნამდვილი ფესვი?',
    },
    options: [
      { en: 'k = -2 or k = 6', ka: 'k = -2 ან k = 6' },
      { en: 'k = 2 or k = -6', ka: 'k = 2 ან k = -6' },
      { en: 'k = 0 or k = 4', ka: 'k = 0 ან k = 4' },
      { en: 'k = 3 only', ka: 'მხოლოდ k = 3' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Set discriminant Δ = 0: (-k)² - 4(1)(k + 3) = k² - 4k - 12 = 0 ⇒ (k - 6)(k + 2) = 0 ⇒ k = 6 or k = -2.',
      ka: 'ზუსტად ერთი ფესვია მაშინ, როცა Δ = 0: k² - 4k - 12 = 0 ⇒ (k - 6)(k + 2) = 0 ⇒ k = 6 ან k = -2.',
    },
  },
  {
    id: 'naec-math-8',
    subjectId: 'math',
    sectionTag: { en: 'Solid Geometry · 2 pts', ka: 'სტერეომეტრია · 2 ქულა' },
    points: 2,
    prompt: {
      en: 'A cylinder has base radius r = 3 cm and height h = 5 cm. What is its total surface area?',
      ka: 'ცილინდრის ფუძის რადიუსია r = 3 სმ, ხოლო სიმაღლე h = 5 სმ. იპოვე ცილინდრის სრული ზედაპირის ფართობი.',
    },
    options: [
      { en: '30π cm²', ka: '30π სმ²' },
      { en: '48π cm²', ka: '48π სმ²' },
      { en: '39π cm²', ka: '39π სმ²' },
      { en: '45π cm²', ka: '45π სმ²' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Total area = 2πr² + 2πrh = 2π(9) + 2π(3)(5) = 18π + 30π = 48π cm².',
      ka: 'S_სრული = 2πr² + 2πrh = 2π·9 + 2π·3·5 = 18π + 30π = 48π სმ².',
    },
  },

  // ===================== NAEC GEORGIAN LANGUAGE & LITERATURE (8) =====================
  {
    id: 'naec-lit-1',
    subjectId: 'literature',
    sectionTag: { en: 'Text Editing · Grammar · 1 pt', ka: 'ტექსტის რედაქტირება · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Identify the grammatically CORRECT Georgian sentence according to NAEC orthography and subject-verb agreement norms:',
      ka: 'მონიშნე გრამატიკულად სწორი წინადადება ქართული სალიტერატურო ენის ნორმების მიხედვით:',
    },
    options: [
      {
        en: 'ყველა მოსწავლეებმა წარმატებით ჩააბარეს გამოცდა.',
        ka: 'ყველა მოსწავლეებმა წარმატებით ჩააბარეს გამოცდა.',
      },
      {
        en: 'ყველა მოსწავლემ წარმატებით ჩააბარა გამოცდა.',
        ka: 'ყველა მოსწავლემ წარმატებით ჩააბარა გამოცდა.',
      },
      {
        en: 'ყველა მოსწავლემ წარმატებით ჩააბარეს გამოცდები.',
        ka: 'ყველა მოსწავლემ წარმატებით ჩააბარეს გამოცდები.',
      },
      {
        en: 'ბევრმა მოსწავლეებმა გაიგეს დავალება.',
        ka: 'ბევრმა მოსწავლეებმა გაიგეს დავალება.',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'After quantifiers like "ყველა" (every/all) or "ბევრი" (many), Georgian nouns stay in the singular ("მოსწავლემ") and take a singular verb ("ჩააბარა").',
      ka: '„ყველა“ და „ბევრი“ სიტყვების შემდეგ სახელი მხოლობით რიცხვში დგას („მოსწავლემ“) და ზმნაც მხოლობითში ეწყობა („ჩააბარა“).',
    },
  },
  {
    id: 'naec-lit-2',
    subjectId: 'literature',
    sectionTag: { en: 'Text Editing · Punctuation · 1 pt', ka: 'ტექსტის რედაქტირება · პუნქტუაცია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In Georgian punctuation, which sentence uses commas correctly around the parenthetical/introductory phrase?',
      ka: 'რომელ წინადადებაშია სასვენი ნიშნები (მძიმეები) სწორად დასმული ჩართული სიტყვის გარშემო?',
    },
    options: [
      {
        en: 'ეს საკითხი რა თქმა უნდა მნიშვნელოვანია.',
        ka: 'ეს საკითხი რა თქმა უნდა მნიშვნელოვანია.',
      },
      {
        en: 'ეს საკითხი, რა თქმა უნდა, მნიშვნელოვანია.',
        ka: 'ეს საკითხი, რა თქმა უნდა, მნიშვნელოვანია.',
      },
      {
        en: 'ეს საკითხი რა თქმა უნდა, მნიშვნელოვანია.',
        ka: 'ეს საკითხი რა თქმა უნდა, მნიშვნელოვანია.',
      },
      {
        en: 'ეს, საკითხი რა თქმა უნდა მნიშვნელოვანია.',
        ka: 'ეს, საკითხი რა თქმა უნდა მნიშვნელოვანია.',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Georgian parenthetical expression "რა თქმა უნდა" (of course) inside a clause must be set off by commas on both sides.',
      ka: 'ჩართული გამოთქმა „რა თქმა უნდა“ წინადადების შიგნით ორივე მხრიდან გამოიყოფა მძიმით.',
    },
  },
  {
    id: 'naec-lit-3',
    subjectId: 'literature',
    sectionTag: { en: 'Text Editing · Morphology · 1 pt', ka: 'ტექსტის რედაქტირება · მორფოლოგია · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which verb form correctly follows Georgian normative spelling (სწორი ზმნური ფორმა)?',
      ka: 'რომელი ზმნური ფორმაა ნორმატიულად სწორი?',
    },
    options: [
      { en: 'შეურაწყოფა', ka: 'შეურაწყოფა' },
      { en: 'შეურაცხყოფა', ka: 'შეურაცხყოფა' },
      { en: 'შეურაცყოფა', ka: 'შეურაცყოფა' },
      { en: 'შეურაწხყოფა', ka: 'შეურაწხყოფა' },
    ],
    correctIndex: 1,
    explanation: {
      en: '"შეურაცხყოფა" preserves both "ც" and "ხ" from the Old Georgian root "შეურაცხ-" (to disregard/insult), one of the most frequently tested NAEC editing items.',
      ka: 'სწორი ფორმაა „შეურაცხყოფა“ („ც“ და „ხ“ თანხმოვნებით) — NAEC-ის რედაქტირების ერთ-ერთი ყველაზე ხშირი საკითხი.',
    },
  },
  {
    id: 'naec-lit-4',
    subjectId: 'literature',
    sectionTag: { en: 'Reading Comprehension · 2 pts', ka: 'ტექსტის გააზრება · 2 ქულა' },
    points: 2,
    sourceExcerpt: {
      en: '„ვინც წყალსა ზედა ასაშენებელსა აშენებს, მან უნდა იცოდეს, რომ ტალღა არ დაინდობს არც სუსტ საძირკველსა და არც ყალბ სიამაყეს.“',
      ka: '„ვინც წყალსა ზედა ასაშენებელსა აშენებს, მან უნდა იცოდეს, რომ ტალღა არ დაინდობს არც სუსტ საძირკველსა და არც ყალბ სიამაყეს.“',
    },
    prompt: {
      en: 'What is the central metaphorical meaning of the "wave" (ტალღა) in this passage?',
      ka: 'რა ძირითადი მეტაფორული მნიშვნელობა აქვს „ტალღას“ მოცემულ ფრაგმენტში?',
    },
    options: [
      {
        en: 'Reality and historical trial that inevitably expose fragile foundations and empty pretension',
        ka: 'დროისა და სინამდვილის გამოცდა, რომელიც ააშკარავებს სუსტ საფუძველსა და ყალბ თავმომწონეობას',
      },
      {
        en: 'Coastal engineering standards in ancient Phasis',
        ka: 'ძველი ფაზისის სანაპირო ნაგებობების ინჟინერია',
      },
      {
        en: 'Literal maritime navigation rules',
        ka: 'მხოლოდ საზღვაო ნავიგაციის ტექნიკური წესი',
      },
      {
        en: 'An endorsement of abandoning effort altogether',
        ka: 'შრომისა და მშენებლობის უარყოფა',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Georgian critical reading tasks, distinguish literal imagery from moral metaphor: the wave tests the durability of human character and institutions.',
      ka: 'ტექსტის გააზრების დავალებაში მნიშვნელოვანია მხატვრული მეტაფორის ამოცნობა: ტალღა წარმოადგენს სინამდვილის მკაცრ გამოცდას.',
    },
  },
  {
    id: 'naec-lit-5',
    subjectId: 'literature',
    sectionTag: { en: 'Rustaveli · Poetics · 1 pt', ka: 'რუსთაველი · პოეტიკა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'In "The Knight in the Panther’s Skin", why does Avtandil write a formal testament before departing to search for Tariel?',
      ka: '„ვეფხისტყაოსანში“ რატომ უტოვებს ავთანდილი ანდერძს როსტევან მეფეს ტარიელის საძებნელად წასვლის წინ?',
    },
    options: [
      {
        en: 'To justify his moral duty toward a sworn friend ("brother") and defend his decision with philosophical, Christian, and civic arguments',
        ka: 'რათა ფილოსოფიური, ქრისტიანული და რაინდული არგუმენტებით დაასაბუთოს ძმადნაფიცის დახმარების ზნეობრივი ვალი',
      },
      {
        en: 'To claim the Indian throne for Arabia by inheritance',
        ka: 'ინდოეთის ტახტის მემკვიდრეობით მოსათხოვნად',
      },
      {
        en: 'To renounce his loyalty to Tinatin',
        ka: 'თინათინის სიყვარულზე უარის სათქმელად',
      },
      {
        en: 'To criticize Pridon’s kingdom of Mulgazanzar',
        ka: 'ფრიდონის სამეფოს გასაკრიტიკებლად',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Avtandil’s Testament is a cornerstone of Rustaveli’s humanism, arguing that loyalty, courage, and wisdom outweigh personal safety.',
      ka: 'ავთანდილის ანდერძი რუსთაველის ჰუმანიზმის მწვერვალია, სადაც მეგობრისადმი ერთგულება და გონიერება პირად უსაფრთხოებაზე მაღლა დგას.',
    },
  },
  {
    id: 'naec-lit-6',
    subjectId: 'literature',
    sectionTag: { en: '19th c. Realism · 2 pts', ka: 'XIX ს. რეალიზმი · 2 ქულა' },
    points: 2,
    prompt: {
      en: 'In Ilia Chavchavadze’s "Letters of a Traveler", how does the Lelt Ghunia episode deepen the narrator’s understanding of Georgia?',
      ka: 'ილია ჭავჭავაძის „მგზავრის წერილებში“ რა მხრივ აღრმავებს ლელთ ღუნიასთან შეხვედრა მთხრობელის თვალსაწიერს?',
    },
    options: [
      {
        en: 'A simple Mokheve highlander articulates sharp historical memory and national self-reliance—proving civic wisdom lives among ordinary people',
        ka: 'უბრალო მოხევე გლეხი გამოთქვამს ღრმა ისტორიულ აზრს და თავისუფლების სურვილს, რითაც ჩანს ხალხის სულიერი სიფხიზლე',
      },
      {
        en: 'Lelt Ghunia advises the narrator to remain in St. Petersburg permanently',
        ka: 'ლელთ ღუნია ურჩევს მთხრობელს პეტერბურგში დაბრუნებას',
      },
      {
        en: 'The episode is a humorous satire of Georgian cuisine',
        ka: 'ეპიზოდი მხოლოდ იუმორისტულ სცენას წარმოადგენს',
      },
      {
        en: 'Lelt Ghunia praises imperial censorship',
        ka: 'ლელთ ღუნია იწონებს იმპერიულ ცენზურას',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Through Lelt Ghunia’s famous reflection ("We used to belong to ourselves"), Ilia bridges educated reformers with the lived dignity of the peasantry.',
      ka: 'ლელთ ღუნიას სიტყვებით („ჩვენი თავი ჩვენადვე გვეყუდნეს“) ილია აერთიანებს განათლებულ თაობასა და ხალხის ისტორიულ მეხსიერებას.',
    },
  },
  {
    id: 'naec-lit-7',
    subjectId: 'literature',
    sectionTag: { en: 'Vazha-Pshavela · Ethics · 2 pts', ka: 'ვაჟა-ფშაველა · ეთიკა · 2 ქულა' },
    points: 2,
    prompt: {
      en: 'In Vazha-Pshavela’s "Host and Guest", why does the Kist community exile or condemn Joqola even though Zviadauri was their enemy?',
      ka: 'ვაჟა-ფშაველას „სტუმარ-მასპინძელში“ რატომ უპირისპირდება ქისტების თემი ჯოყოლას, მიუხედავად იმისა, რომ ზვიადაური მათი მტერი იყო?',
    },
    options: [
      {
        en: 'Because collective vendetta collides with sacred hospitality: Joqola honors the moral law of protecting his guest over tribal vengeance',
        ka: 'თემის შურისძიების წესი ეჯახება სტუმარმასპინძლობის წმინდა კანონს, ჯოყოლა კი ადამიანურ ღირსებას არ ღალატობს',
      },
      {
        en: 'Because Joqola wanted to seize Zviadauri’s weapons',
        ka: 'რადგან ჯოყოლას ზვიადაურის იარაღის დაუფლება სურდა',
      },
      {
        en: 'Because Aghaza refused to light a fire in the house',
        ka: 'რადგან აღაზამ სტუმარს კერია არ აუნთო',
      },
      {
        en: 'Because Joqola violated a royal decree from Tbilisi',
        ka: 'რადგან ჯოყოლამ თბილისის მეფის ბრძანება დაარღვია',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Both Joqola and Aghaza affirm conscience and sacred hospitality above collective hatred—the core tragic tension of Vazha’s mountain epics.',
      ka: 'ჯოყოლა და აღაზა თემის სიძულვილზე მაღლა სტუმრის დაცვასა და ადამიანურ სინდისს აყენებენ.',
    },
  },
  {
    id: 'naec-lit-8',
    subjectId: 'literature',
    sectionTag: { en: 'Modernism · Stylistics · 1 pt', ka: 'მოდერნიზმი · სტილისტიკა · 1 ქულა' },
    points: 1,
    prompt: {
      en: 'Which poetic device dominates Galaktion Tabidze’s opening line "ქარი ქრის, ქარი ქრის, ქარი ქრის" ("The wind blows, the wind blows, the wind blows")?',
      ka: 'რომელი მხატვრული ხერხი ქმნის რიტმულ-მუსიკალურ ეფექტს გალაკტიონის სტრიქონში „ქარი ქრის, ქარი ქრის, ქარი ქრის“?',
    },
    options: [
      {
        en: 'Anaphoric repetition and alliteration ("ქ-რ") creating auditory wind movement',
        ka: 'გამეორება (რეფრენი) და ალიტერაცია („ქ-რ“ ბგერების), რაც ქარის ხმაურს ბაძავს',
      },
      {
        en: 'Historical chronicle prose with exact dates',
        ka: 'საისტორიო ქრონიკული პროზა ზუსტი თარიღებით',
      },
      {
        en: 'Sixteen-syllable heroic Shairi',
        ka: 'თექვსმეტმარცვლიანი გმირული შაირი',
      },
      {
        en: 'Comic dialogue satire',
        ka: 'კომიკური დიალოგური სატირა',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Galaktion combines triple lexical repetition with crisp "ქ" and "რ" consonant alliteration so the reader literally hears the sweeping autumn wind.',
      ka: 'სამმაგი გამეორება და „ქ-რ“ ბგერწერა ქმნის სიმბოლისტურ აკუსტიკას და ქარის მოძრაობის შეგრძნებას.',
    },
  },
  ...EXPANSION_NAEC_QUESTIONS,
];
