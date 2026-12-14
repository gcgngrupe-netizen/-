import type { StudyTopic } from '../types/talga';

export const HAGIOGRAPHY_AND_GRAMMAR_TOPICS: StudyTopic[] = [
  // ===================== 1. SHUSHANIK (ALL 13 CHAPTERS) =====================
  {
    id: 'lit-shushanik',
    subjectId: 'literature',
    title: {
      en: 'Jakob Tsurtaveli: "Martyrdom of Shushanik" (Full Chapters)',
      ka: 'იაკობ ცურტაველი: „შუშანიკის წამება“ (სრული თავები და ლექსიკონი)',
    },
    subtitle: {
      en: 'Complete 13-chapter Old Georgian reader, parallel commentary & archaic glossary (476–483 CE)',
      ka: 'V საუკუნის უძველესი ქართული ძეგლის 13-ვე თავი, პარალელური განმარტება და ლექსიკონი',
    },
    eraOrDomain: {
      en: '5th c. CE · Hagiography',
      ka: 'V ს. · ჰაგიოგრაფია',
    },
    readingMinutes: 25,
    overview: {
      en: 'Written between 476 and 483 CE by eyewitness priest Jakob Tsurtaveli, "The Martyrdom of Queen Shushanik" is the oldest surviving monument of Georgian literature. Set in Lower Kartli (Tsurtavi) under Sasanian Persian pressure, it chronicles Queen Shushanik’s six-year moral and spiritual resistance after her husband, Pitiakhsh Varsken, renounces Christianity for Zoroastrianism.',
      ka: '476–483 წლებში მოვლენათა უშუალო თვითმხილველის, იაკობ ხუცესის მიერ დაწერილი „შუშანიკის წამება“ ქართული მწერლობის ჩვენამდე მოღწეული უძველესი ძეგლია. თხზულება ასახავს V საუკუნის ქართლის პოლიტიკურ-რელიგიურ დრამას: სპარსეთის შაჰ პეროზის კარზე მაზდეანობაზე გადასულ პიტიახშ ვარსქენს სასტიკი წინააღმდეგობით უპირისპირდება დედოფალი შუშანიკი.',
    },
    keyConcepts: [
      {
        term: { en: 'Eyewitness Realism & Confessor-Author', ka: 'თვითმხილველი ავტორი და დოკუმენტურობა' },
        detail: {
          en: 'Jakob is both chronicler and Shushanik’s spiritual father, blending dramatic dialogue, psychological portraits, and political history.',
          ka: 'იაკობ ხუცესი თავად მონაწილეობს მოვლენებში, რაც ტექსტს ანიჭებს ფსიქოლოგიურ სიღრმესა და ისტორიულ სანდოობას.',
        },
      },
      {
        term: { en: 'Faith as Civic & Patriotic Duty', ka: 'რწმენა, როგორც ეროვნული და ზნეობრივი სიმტკიცე' },
        detail: {
          en: 'In 5th-century Kartli, Varsken’s apostasy to Mazdaism is simultaneously political treason to Sasanian Iran; Shushanik’s fidelity defends moral sovereignty.',
          ka: 'V საუკუნის ქართლში სარწმუნოების ღალატი პოლიტიკურ ღალატს უდრიდა; შუშანიკის ბრძოლა სულიერი და ზნეობრივი სუვერენიტეტის დაცვაა.',
        },
      },
      {
        term: { en: 'Biblical Typology (Job, Daniel, Paul)', ka: 'ბიბლიური პარალელები და ჰაგიოგრაფიული კანონი' },
        detail: {
          en: 'Shushanik endures prison, irons, and bodily affliction like Job, transforming physical defeat into eternal spiritual victory.',
          ka: 'შუშანიკის ტანჯვა იობ მრავალვნებულისა და მოციქულ პავლეს სიტყვების („სარწმუნოება სიყვარულით მოქმედი“) მხატვრულ გააზრებაზე დგას.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Historical Backdrop: Pitiakhsh Varsken & King Peroz',
          ka: 'ისტორიული ფონი: პიტიახში ვარსქენი და შაჰი პეროზი (459–484)',
        },
        body: {
          en: 'Varsken (son of Arshusha) governed Gogarene/Lower Kartli from Tsurtavi. Seeking military support against Vakhtang Gorgasali and favor with Sasanian Shah Peroz, Varsken converted to Zoroastrianism in 470 CE and promised to convert his family—triggering Shushanik’s six-year ordeal (470–475 CE).',
          ka: 'არშუშას ძე ვარსქენი ქვემო ქართლის (გოგარენეს) პიტიახში იყო ცურტავში. ვახტანგ გორგასლის წინააღმდეგ შაჰ პეროზის კეთილგანწყობის მოსაპოვებლად მან 470 წელს მაზდეანობა მიიღო და მეუღლის გამაზდეანებაც აღუთქვა, რასაც ექვსწლიანი წამება მოჰყვა.',
        },
        highlight: '470 CE Varsken’s apostasy · Oct 17, 475 CE Shushanik’s death',
      },
      {
        heading: {
          en: 'Dramatic Structure & Character Psychology',
          ka: 'კომპოზიცია და პერსონაჟთა სახეები',
        },
        body: {
          en: 'Notice the sharp psychological contrast: Varsken oscillates between cunning persuasion, violent rage, and wounded pride, whereas Bishop Aphots and Jakob face fear while Shushanik alone rises into fearless ascetic leadership.',
          ka: 'თხზულებაში მკვეთრია ვარსქენის მერყევი, ფიცხი და ძალაუფლების მოყვარული ხასიათი, სასულიერო პირთა შიში და შუშანიკის ურყევი, შეუპოვარი სულიერი სიმაღლე.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Georgian Literature regularly excerpts chapters II, III, V, VIII, XI, and XIII of "Shushanik" to test Old Georgian vocabulary (სენაკი, ასტამი, საბრჴე, ნაკადული), biblical allusions, and the political meaning of Varsken’s betrayal.',
      ka: 'NAEC-ის გამოცდებზე განსაკუთრებით ხშირად მოდის „შუშანიკის წამების“ II, III, V, VIII, XI და XIII თავები, ძველი ქართული ლექსიკის ცოდნა და ვარსქენის საქციელის ისტორიულ-ზნეობრივი შეფასება.',
    },
    hagiographyChapters: [
      {
        id: 'shush-1',
        chapterLabel: { en: 'Chapter I', ka: 'თავი I' },
        title: { en: 'Prologue & Varsken’s Journey to Persia', ka: 'შესავალი და ვარსქენის გამგზავრება სპარსეთში' },
        oldGeorgianText:
          'და აწ დამტკიცებულად გითხრა თქუენ აღსასრული წმიდისა და სანატრელისა შუშანიკისი.\nიყო მერვესა წელსა სპარსთა მეფისასა კარად სამეფოდ წარემართა ვარსქენ პიტიახში, ძჱ არშუშაჲსი... არა თუ პატივისა მოღებისათჳს, არამედ რაჲთა ძღუნად თავი თჳსი შესწიროს მეფესა მას უარის-ყოფითა ჭეშმარიტისა ღმრთისაჲთა.',
        parallelModernKa:
          'ავტორი, იაკობ ხუცესი, გვამცნობს, რომ დანამდვილებით გვიამბობს წმინდა შუშანიკის მოწამეობრივ აღსასრულს. სპარსეთის მეფე პეროზის მეფობის მერვე წელს არშუშას ძე ვარსქენ პიტიახში გაემგზავრა სამეფო კარზე, არა პატივის საძიებლად, არამედ იმისათვის, რომ ჭეშმარიტი ღმერთის უარყოფითა და ცეცხლთაყვანისმცემლობის (ატროშანის) მიღებით ძღვნად მიეცა თავი სპარსთა მეფისთვის, სანაცვლოდ კი მისი ასული შეირთო ცოლად.',
        englishTranslation:
          'Jakob begins: "I will now relate faithfully the end of the blessed Shushanik." In the eighth year of Shah Peroz, Pitiakhsh Varsken, son of Arshusha, travels to the Sasanian court and voluntarily renounces Christ for fire-worship to win political favor and a Persian royal bride.',
        contextNote: {
          en: 'Notice how Jakob frames Varsken’s sin immediately as deliberate ("ძღუნად თავი თჳსი შესწიროს") rather than coerced.',
          ka: 'ავტორი ხაზს უსვამს, რომ ვარსქენმა ნებაყოფლობით უღალატა რწმენას პოლიტიკური კარიერისა და ძალაუფლების გამო.',
        },
        glossaryTerms: [
          { term: 'აწ', meaning: { en: 'Now', ka: 'ახლა' } },
          { term: 'პიტიახში', meaning: { en: 'Border margrave / governor of Lower Kartli', ka: 'სასაზღვრო ოლქის მმართველი (ერისთავი)' } },
          { term: 'ძღუენი', meaning: { en: 'Gift, offering', ka: 'საჩუქარი, ძღვენი' } },
          { term: 'ატროშანი', meaning: { en: 'Zoroastrian fire temple', ka: 'ცეცხლთაყვანისმცემელთა საკერპო (ცეცხლის ტაძარი)' } },
        ],
      },
      {
        id: 'shush-2',
        chapterLabel: { en: 'Chapter II', ka: 'თავი II' },
        title: { en: 'Shushanik Leaves the Palace & Mourns', ka: 'შუშანიკის სასახლიდან წასვლა და გლოვა' },
        oldGeorgianText:
          'ვითარცა ესმა წმიდასა შუშანიკს, დავარდა ქუეყანასა ზედა და თავსა დამართ სცემდა და მწარითა ცრემლითა იტყოდა: „საწყალობელ იქმნა უბადრუკი ვარსქენ, რამეთუ უვარ-ყო ჭეშმარიტი ღმერთი!“\nდა აღდგა და დაუტევა ტაძარი თჳსი და ღმრთისმოშიშებით შევიდა ეკლესიად, თანა-მიიყვანნა სამნი ძენი თჳსნი და ერთი ასული.',
        parallelModernKa:
          'როდესაც შუშანიკმა შეიტყო ქმრის განდგომა, მიწაზე დაეცა, ცრემლით დაიტირა უბედური ვარსქენი. შემდეგ დატოვა სადედოფლო სასახლე („ტაძარი“), შვილებთან ერთად შევიდა ეკლესიაში, სამოსელი განიძარცვა, საკურთხევლის წინ ილოცა და განაცხადა, რომ უკვე სიკვდილზე მიდის. შემდეგ მღვდლის პატარა სენაკში დამკვიდრდა.',
        englishTranslation:
          'Learning of Varsken’s apostasy, Shushanik falls weeping for her husband’s spiritual ruin. She leaves the royal palace with her four children, prays at the altar knowing martyrdom awaits, and moves into a cramped cell beside the church.',
        contextNote: {
          en: 'Old Georgian "ტაძარი" here means royal palace/residence, not solely temple.',
          ka: 'ძველ ქართულში „ტაძარი“ ამ კონტექსტში სამეფო სასახლეს ნიშნავს; შუშანიკი დედოფლურ დიდებაზე უარს ამბობს.',
        },
        glossaryTerms: [
          { term: 'ტაძარი', meaning: { en: 'Royal palace / hall', ka: 'სამეფო სასახლე, პალატი' } },
          { term: 'უბადრუკი', meaning: { en: 'Wretched, pitiable', ka: 'საბრალო, უბედური' } },
          { term: 'სენაკი', meaning: { en: 'Small monastic cell / room', ka: 'პატარა ოთახი, განმარტოებული საცხოვრებელი' } },
        ],
      },
      {
        id: 'shush-3',
        chapterLabel: { en: 'Chapter III', ka: 'თავი III' },
        title: { en: 'Varsken’s Return & First Envoy Negotiations', ka: 'ვარსქენის დაბრუნება და მოციქულების გაგზავნა' },
        oldGeorgianText:
          'ხოლო ვითარცა მოვიდა ვარსქენ, უთხრეს მას საქმჱ ესე ყოველი. მაშინ განმძჳნდა იგი და მოუწოდა ეპისკოპოსსა მას და ხუცესთა და ჰრქუა: „უკუეთუ არა მოიქცეს სახიდ ჩემდა, მე თჳთ მოვიყვანო იგი გინა თუ ბრძანებითა ჩემითა.“',
        parallelModernKa:
          'ჰერეთის საზღვრიდან დაბრუნებულ ვარსქენს ამბავი მიუტანეს. მან ჯერ ეპისკოპოსი აფოცი, თავისი ძმა ჯოჯიკი და სხვა დიდებულები მიაგზავნა შუშანიკთან დასარწმუნებლად. შუშანიკმა უპასუხა, რომ ვარსქენი მისთვის სულიერად უკვე უცხო და მკვდარია, თუმცა დიდებულების ხათრით სადედოფლოში არ დაბრუნდება.',
        englishTranslation:
          'Returning from the borderlands, Varsken learns of Shushanik’s departure. He sends Bishop Aphots, his brother Jojik, and courtiers to persuade her back; Shushanik replies that a man who betrayed Christ cannot command her conscience.',
        contextNote: {
          en: 'Jojik and Bishop Aphots remain sympathetic to Shushanik throughout, highlighting internal divisions inside the court.',
          ka: 'ჯოჯიკი და ეპისკოპოსი აფოცი ფარულად შუშანიკის თანამოაზრეები არიან, თუმცა ვარსქენის სისასტიკეს უფრთხიან.',
        },
        glossaryTerms: [
          { term: 'განმძჳნდა', meaning: { en: 'Became furious', ka: 'განრისხდა, გაშმაგდა' } },
          { term: 'უკუეთუ', meaning: { en: 'If', ka: 'თუ, თუკი' } },
          { term: 'სახიდ', meaning: { en: 'Homeward / to the house', ka: 'სახლში, შინ' } },
        ],
      },
      {
        id: 'shush-4',
        chapterLabel: { en: 'Chapter IV', ka: 'თავი IV' },
        title: { en: 'Jakob Visits Shushanik at Dawn', ka: 'იაკობ ხუცესის შეხვედრა შუშანიკთან' },
        oldGeorgianText:
          'და მეორესა დღესა შევედ წმიდისა შუშანიკისა და ვარქუ მას: „მტკიცედ დეგ სარწმუნოებასა ზედა, არამედ არა გიცნობია განმძჳნვარებაჲ ვარსქენისი?“\nხოლო მან მრქუა: „ნუ მეშინინ, ხუცეს, სიკუდილისათჳს, რამეთუ ვითარცა იგი ქრისტე ივნო ჩუენთჳს, ეგრეცა მე მოვითმინო.“',
        parallelModernKa:
          'მეორე დილით იაკობ ხუცესი მიდის შუშანიკთან და აფრთხილებს ვარსქენის გაუწონასწორებელი სისასტიკის შესახებ. შუშანიკი მშვიდად პასუხობს, რომ მზადაა ქრისტეს გზაზე წამებისთვის, თუმცა ჯოჯიკისა და თავისი ცოლისდას თხოვნით დროებით თანხმდება სასახლეში პურობაზე დასწრებას, რათა ოჯახში მშვიდობის მცდელობა არ დაიწუნოს.',
        englishTranslation:
          'Jakob warns Shushanik of Varsken’s unpredictable fury; she calmly affirms her readiness to suffer for Christ, yet agrees at Jojik’s pleading to attend a family meal in the palace to show goodwill without compromising her faith.',
        contextNote: {
          en: 'This chapter shows Jakob acting simultaneously as frightened friend and awed witness.',
          ka: 'იაკობი აქ არა იდეალიზებული გმირია, არამედ რეალური ადამიანი, რომელიც შუშანიკს უფრთხილდება.',
        },
        glossaryTerms: [
          { term: 'ხუცესი', meaning: { en: 'Priest, elder', ka: 'მღვდელი' } },
          { term: 'ივნო', meaning: { en: 'Suffered', ka: 'იტანჯა, ევნო' } },
        ],
      },
      {
        id: 'shush-5',
        chapterLabel: { en: 'Chapter V', ka: 'თავი V' },
        title: { en: 'The Banquet Confrontation & First Beating', ka: 'ნადიმი და ვარსქენის პირველი ფიზიკური ძალადობა' },
        oldGeorgianText:
          'და ვითარცა მოვიდა ჟამი პურობისაჲ, შევიდეს ჯოჯიკ და ცოლი მისი და წმიდაჲ შუშანიკ... ხოლო ვარსქენ გულმწყრალ იქმნა, დაჰხეთქნა წინაშე მყოფნი და ასტამითა სცა თავსა წმიდისა შუშანიკისასა და ერთი თუალი დაუბნელა.',
        parallelModernKa:
          'პურობისას, როცა ჯოჯიკის ცოლმა ღვინის ჭიქა გაუწოდა შუშანიკს, დედოფალმა გატეხა ჭიქა და უარი თქვა მოღალატე ქმართან ერთად პურ-მარილზე („ოდეს ყოფილ არს აქამომდე, თუმცა მამათა და დედათა ერთად ეჭამა პური?!“). გაცოფებულმა ვარსქენმა სცემა შუშანიკი, თმით ათრია და ასტამით (კერიის რკინის ჯოხით) თვალი დაუზიანა.',
        englishTranslation:
          'At the banquet, when offered wine by Jojik’s wife, Shushanik smashes the cup rather than share table fellowship with an apostate. Enraged, Varsken strikes her with an iron hearth-poker (astami), severely injuring her face and eye.',
        contextNote: {
          en: 'The line "ოდეს ყოფილ არს აქამომდე..." exposes Shushanik’s fierce wit as she uses social propriety as a shield against sharing Varsken’s apostate table.',
          ka: 'ცნობილი ფრაზა „ოდეს ყოფილ არს აქამომდე...“ შუშანიკის მახვილგონივრული საბაბია მოღალატესთან თანამეინახეობის ასარიდებლად.',
        },
        glossaryTerms: [
          { term: 'პურობა', meaning: { en: 'Banquet / meal', ka: 'სადილი, ნადიმი' } },
          { term: 'ასტამი', meaning: { en: 'Iron fire-poker / hearth rod', ka: 'კერიის რკინის ჯოხი (ცეცხლის საჩხრეკი)' } },
          { term: 'გულმწყრალი', meaning: { en: 'Wrathful, enraged', ka: 'განრისხებული, გულმოსული' } },
        ],
      },
      {
        id: 'shush-6',
        chapterLabel: { en: 'Chapter VI', ka: 'თავი VI' },
        title: { en: 'Torn Robes, Irons & Exile into the Cell', ka: 'ბორკილების დადება და სასახლის კუთხეში დამწყვდევა' },
        oldGeorgianText:
          'მაშინ ვარსქენ უბრძანა მონათა თჳსთა, რაჲთა შეკრან იგი რკინითა და დაჰკრძალონ სენაკსა ერთსა. და იქმნა გლოვაჲ დიდი სახლსა მას შინა.',
        parallelModernKa:
          'ნადიმის შემდეგ ვარსქენი ჯაჭვებით აკრავს ნაცემ შუშანიკს და პატარა ბნელ სენაკში კეტავს; კარზე კი მცველს აყენებს, რათა არავინ შეუშვას. იაკობ ხუცესი საიდუმლოდ მცველს ძღვენს აძლევს, შედის სენაკში, სისხლს უწმენდს დედოფალს და სახარებითა და ფსალმუნებით ანუგეშებს.',
        englishTranslation:
          'Varsken chains the bruised queen in irons inside a dark side-chamber under armed guard. Jakob bribes the guard secretly to clean her wounds and bring her the Gospels and Psalter.',
        contextNote: {
          en: 'The contrast between royal chains and spiritual freedom defines chapters VI–IX.',
          ka: 'ხორციელი ბორკილები ვერ ზღუდავს დედოფლის სულიერ თავისუფლებას.',
        },
        glossaryTerms: [
          { term: 'დაჰკრძალონ', meaning: { en: 'Lock up / guard closely', ka: 'ჩაკეტონ, დაამწყვდიონ' } },
          { term: 'საკრავი', meaning: { en: 'Fetters, chains', ka: 'ბორკილი, ჯაჭვი' } },
        ],
      },
      {
        id: 'shush-7',
        chapterLabel: { en: 'Chapter VII', ka: 'თავი VII' },
        title: { en: 'Varsken’s Second Attack & Refusal of Jewels', ka: 'სამკაულების მოთხოვნა და შუშანიკის პასუხი' },
        oldGeorgianText:
          'შემდგომად დღეთა რაოდენთამე მიავლინა ვარსქენ და ჰრქუა: „მომეც სამკაული იგი, რომელი მე მიგეც შენ!“ ხოლო წმიდამან შუშანიკ უგზავნა ყოველივე და ჰრქუა: „მე სამკაული ჩემი არა ზეციერი არსა?!“',
        parallelModernKa:
          'ვარსქენი შუშანიკს სთხოვს დააბრუნოს ყველა საჩუქარი და ძვირფასი სამკაული. შუშანიკი უმალვე უგზავნის ქმრის მიერ ნაჩუქარ ოქრო-ვერცხლს და ამბობს, რომ მისი ნამდვილი სამკაული ზეცაშია. ვარსქენი სარწმუნოებიდან მოცილებას ვერ აღწევს და ბრძანებს მის საჯაროდ დასჯას.',
        englishTranslation:
          'Varsken demands the return of the gold jewels he gave her; Shushanik sends back every ornament immediately, declaring that her true treasure lies in heaven, prompting Varsken to order harsher public punishment.',
        contextNote: {
          en: 'Echoes Matthew 6:19–20 ("lay up for yourselves treasures in heaven").',
          ka: 'ეფუძნება სახარების სიტყვებს ზეციური საუნჯის შესახებ; შუშანიკი მიწიერ სიმდიდრეს სრულიად უარყოფს.',
        },
        glossaryTerms: [
          { term: 'მიავლინა', meaning: { en: 'Sent an envoy', ka: 'გაგზავნა მოციქული' } },
          { term: 'სამკაული', meaning: { en: 'Jewelry, adornment', ka: 'ძვირფასეულობა' } },
        ],
      },
      {
        id: 'shush-8',
        chapterLabel: { en: 'Chapter VIII', ka: 'თავი VIII' },
        title: { en: 'Public Scourging, Dragging Through Thorns & Prison', ka: 'ეკალ-ბარდებში თრევა და ციხეში ჩაგდება' },
        oldGeorgianText:
          'მაშინ განრისხნა ვარსქენ, გამოიყვანა იგი ეკლესიად მიმავალი, აგინებდა და სცემდა ფერჴითა... და ჯაჭჳთა მით მძიმითა წარიყვანეს ციხედ ბორკილებითა.',
        parallelModernKa:
          'ეკლესიიდან გამოსულ შუშანიკს ვარსქენი 300 ჯოხს არტყმევინებს, ფეხშიშველს ათრევს ეკალ-ბარდებზე და მძიმე რკინის ჯაჭვით ბორკილდადებულს ცურტავის ციხეში აგზავნის. გზად სისხლი ასველებს მიწას, ხალხი კი ტირილით მიჰყვება დედოფალს.',
        englishTranslation:
          'Enraged, Varsken has Shushanik beaten with 300 lashes, dragged barefoot over thorns, and marched in heavy iron fetters to Tsurtavi prison as weeping crowds line the road.',
        contextNote: {
          en: 'Marks the shift from domestic confinement to formal six-year imprisonment in Tsurtavi fortress.',
          ka: 'ამ თავიდან იწყება შუშანიკის ექვსწლიანი პატიმრობა ცურტავის ციხეში.',
        },
        glossaryTerms: [
          { term: 'ფერჴითა', meaning: { en: 'With his feet', ka: 'ფეხებით' } },
          { term: 'ბორკილი', meaning: { en: 'Shackles, leg-irons', ka: 'რკინის ხუნდები' } },
        ],
      },
      {
        id: 'shush-9',
        chapterLabel: { en: 'Chapter IX', ka: 'თავი IX' },
        title: { en: 'Six Years in Prison, Asceticism & Charity', ka: 'ექვსწლიანი პატიმრობა, ასკეტიზმი და ქველმოქმედება' },
        oldGeorgianText:
          'და იყო ციხესა მას შინა ექუს წელ და სულითა მხიარულ იყო და ღამე და დღე ლოცვასა შინა იყო და წიგნთა წმიდათა იკითხავნ.',
        parallelModernKa:
          'ცურტავის ციხეში შუშანიკი ექვს წელიწადს ატარებს მკაცრ მარხვაში, ფეხზე დგომით ლოცვასა და ფსალმუნების კითხვაში. პატიმრობის მიუხედავად, ის ქრისტიანული თანაგრძნობით იწყალებს სნეულებს, განკურნებისა და ნუგეშის სიმბოლოდ იქცევა მთელი მხარისთვის.',
        englishTranslation:
          'For six years inside Tsurtavi prison, Shushanik spends her days and nights in prayer, fasting, and reading Scripture—becoming a spiritual beacon visited by the sick and grieving.',
        contextNote: {
          en: 'Demonstrates classic hagiographic transformation: the prison becomes a monastery ("უდაბნო").',
          ka: 'ციხე იქცევა სულიერი სრულყოფის ასკეტურ მონასტრად.',
        },
        glossaryTerms: [
          { term: 'იკითხავნ', meaning: { en: 'Used to read regularly', ka: 'კითხულობდა (ხოლმეობითი)' } },
          { term: 'ღუაწლი', meaning: { en: 'Spiritual struggle / ascetic feat', ka: 'სულიერი შრომა, გმირობა' } },
        ],
      },
      {
        id: 'shush-10',
        chapterLabel: { en: 'Chapter X', ka: 'თავი X' },
        title: { en: 'Deacon’s Warning & Clerical Weakness', ka: 'დიაკვნის გაფრთხილება და სასულიერო პირთა სიმხდალე' },
        oldGeorgianText:
          'და ოდეს მოვლო ვარსქენ ქორანი იგი, განრისხნა და უფროჲსღა დამძიმდა სენი წმიდისაჲ... ხოლო მღდელნი იგი ვერ იკადრებდეს ხილვად მისა შიშისაგან ვარსქენისა.',
        parallelModernKa:
          'მღვდლები და ეპისკოპოსები ვარსქენის შიშით ვერ ბედავენ მის წინააღმდეგ ხმის ამოღებას და შუშანიკსაც უგზავნიან თხოვნას, დათმოს და შინ დაბრუნდეს. დედოფალი ამხელს მათ სულმოკლეობას და შეახსენებს, რომ სულიერი მწყემსი არ უნდა უფრთხოდეს მიწიერ ტირანს.',
        englishTranslation:
          'Terrified of Varsken, several priests urge Shushanik to compromise and return home. She firmly rebukes their timidity, reminding them that shepherds must never bow to tyranny.',
        contextNote: {
          en: 'Highlight of Shushanik’s moral leadership—she instructs the clergy rather than bowing to compromise.',
          ka: 'შუშანიკი სულიერად მაღლა დგას დამფრთხალ სასულიერო იერარქიაზე.',
        },
        glossaryTerms: [
          { term: 'ვერ იკადრებდეს', meaning: { en: 'Did not dare', ka: 'ვერ ბედავდნენ' } },
          { term: 'სულმოკლეობა', meaning: { en: 'Cowardice, faint-heartedness', ka: 'სიმხდალე' } },
        ],
      },
      {
        id: 'shush-11',
        chapterLabel: { en: 'Chapter XI', ka: 'თავი XI' },
        title: { en: 'Mortal Illness, Worms & Children’s Apostasy', ka: 'მძიმე სნეულება და შვილების გამაზდეანება' },
        oldGeorgianText:
          'და სნეულებითა მით დაბერდა და დაწყლულდა ჴორცი მისი, და მაშინ უთხრეს, ვითარმედ შვილნი შენნი მიიქცნეს მოგუებად. და იტყოდა: „უფალო, ნუ შეურაცხ-ჰყოფ ცრემლთა ჩემთა!“',
        parallelModernKa:
          'სხეული დაუწყლულდა მძიმე ბორკილებისა და ნესტისგან, მატლები დაესია. ამ დროს მიუტანეს მწარე ამბავი, რომ მისი ოთხივე შვილი ვარსქენმა მოგვობაზე (ცეცხლთაყვანისმცემლობაზე) მოაქცია. შუშანიკმა მწარედ იგლოვა შვილების სულიერი დაღუპვა და მხურვალედ ილოცა მათთვის.',
        englishTranslation:
          'Her body swells and festers under heavy irons. News arrives that Varsken has forced her children into Zoroastrianism; grieving their spiritual loss more than her own pain, Shushanik refuses ever to see them unless they repent.',
        contextNote: {
          en: 'One of the starkest scenes in Georgian prose: Shushanik refuses to prioritize maternal blood ties over spiritual truth.',
          ka: 'შუშანიკის ტრაგიკული სიდიადე სწორედ დედობრივი ტკივილისა და რწმენის პრინციპულობის ჭიდილში ჩანს.',
        },
        glossaryTerms: [
          { term: 'მოგუება', meaning: { en: 'Conversion to Magianism / Zoroastrianism', ka: 'ცეცხლთაყვანისმცემლობის მიღება' } },
          { term: 'შეურაცხ-ყოფა', meaning: { en: 'Despise, disregard', ka: 'უარყოფა, უგულებელყოფა' } },
        ],
      },
      {
        id: 'shush-12',
        chapterLabel: { en: 'Chapter XII', ka: 'თავი XII' },
        title: { en: 'Bishop Ioane, Jojik & Shushanik’s Final Blessings', ka: 'იოანე ეპისკოპოსისა და ჯოჯიკის გამომშვიდობება' },
        oldGeorgianText:
          'და მოვიდა ჯოჯიკ ძმისწულითურთ მისით და ცრემლით ევედრებოდა შენდობასა... ხოლო წმიდამან შუშანიკ უბრძანა დაკრძალვაჲ გუამისა თჳსისაჲ ადგილსა მას, სადა პირველად გამოთრეულ იყო.',
        parallelModernKa:
          'სიკვდილის წინ შუშანიკს ეწვია ჯოჯიკი ოჯახითურთ და პატიება სთხოვა. დედოფალმა აკურთხა ყველა, ვინც მძიმე წლებში თანაუგრძნო, ეპისკოპოსსა და იაკობს კი უანდერძა, დაეკრძალათ იმ ადგილას, სადაც პირველად ათრია ვარსქენმა („სადა-იგი პირველად გამოთრეულ ვიქმენ“).',
        englishTranslation:
          'Near death, Shushanik receives Jojik and Bishop Ioane, forgives those who stood by her, and leaves her last testament: to be buried on the very spot where Varsken first dragged her from the church.',
        contextNote: {
          en: 'Her burial request transforms the site of humiliation into a permanent shrine of spiritual triumph.',
          ka: 'დაკრძალვის ადგილი სიმბოლურად აქცევს ძალადობის ადგილს სულიერი გამარჯვების ძეგლად.',
        },
        glossaryTerms: [
          { term: 'გუამი', meaning: { en: 'Body (mortal remains)', ka: 'სხეული, ცხედარი' } },
          { term: 'შენდობა', meaning: { en: 'Forgiveness', ka: 'პატიება, მიტევება' } },
        ],
      },
      {
        id: 'shush-13',
        chapterLabel: { en: 'Chapter XIII', ka: 'თავი XIII' },
        title: { en: 'Repose of Saint Shushanik (October 17, 475 CE)', ka: 'წმინდა შუშანიკის აღსასრული და დაკრძალვა' },
        oldGeorgianText:
          'და მეორესა დღესა შეჰვედრა სული თჳსი უფალსა, თთუესა ოკდონბერსა ჩჳდმეტსა... და დაჰფლეს პატივითა დიდითა და სასწაულნი მრავალნი აღესრულნეს საფლავსა მისსა ზედა.',
        parallelModernKa:
          'მეშვიდე წელს, 17 ოქტომბერს (475 წელს), დიდი ფსალმუნებითა და სულიერი ნათლით შუშანიკმა სული მიაბარა უფალს. მორწმუნეებმა, ეპისკოპოსებმა და აზნაურებმა პატივით დაკრძალეს იგი ანდერძისამებრ და წმინდანად შერაცხეს. მოგვიანებით, 482 წელს, ვახტანგ გორგასალმა მოღალატე ვარსქენი სიკვდილით დასაჯა.',
        englishTranslation:
          'On October 17, after six years of suffering, Shushanik passes peacefully into eternal life surrounded by chanting clergy and faithful citizens. She is buried with honor according to her testament, becoming Kartli’s first canonized female martyr.',
        contextNote: {
          en: 'Historians note that King Vakhtang Gorgasali later executed Varsken in 482 CE for his treason to Kartli.',
          ka: 'ისტორიული წყაროებით, 482 წელს მეფე ვახტანგ გორგასალმა მოღალატე ვარსქენი სიკვდილით დასაჯა.',
        },
        glossaryTerms: [
          { term: 'შეჰვედრა სული', meaning: { en: 'Commended her spirit', ka: 'სული მიაბარა (გარდაიცვალა)' } },
          { term: 'თთუე ოკდონბერი', meaning: { en: 'Month of October', ka: 'ოქტომბრის თვე' } },
        ],
      },
    ],
  },

  // ===================== 2. ABO OF TBILISI (EPISTLE + 4 CHAPTERS) =====================
  {
    id: 'lit-abo',
    subjectId: 'literature',
    title: {
      en: 'Ioane Sabanisdze: "Martyrdom of Abo of Tbilisi" (Full Chapters)',
      ka: 'იოვანე საბანისძე: „აბო თბილელის წამება“ (სრული თავები და ლექსიკონი)',
    },
    subtitle: {
      en: 'Epistle & all 4 chapters of the 8th-century Tbilisi classic with parallel glossary',
      ka: 'VIII საუკუნის შედევრი: სამოელ კათალიკოსის წერილი, ოთხივე თავი და ძველი ლექსიკონი',
    },
    eraOrDomain: {
      en: '8th c. CE · Hagiography',
      ka: 'VIII ს. · ჰაგიოგრაფია',
    },
    readingMinutes: 18,
    overview: {
      en: 'Composed shortly after January 6, 786 CE by Ioane Sabanisdze at the request of Catholicos Samoel, this work narrates how an Arab perfumer from Baghdad, Abo, arrived in Arab-occupied Kartli with Nerse Eristavi, embraced Georgian language and Christianity, was baptized in Khazaria/Abkhazia, and voluntarily returned to Tbilisi to die for his faith.',
      ka: '786 წლის შემდეგ კათალიკოს სამოელის თხოვნით იოვანე საბანისძის მიერ დაწერილი „აბო თბილელის წამება“ მოგვითხრობს არაბთა ბატონობის ქვეშ მყოფ ქართლში მომხდარ სულიერ სასწაულს: ბაღდადელი ნელსაცხებელთა ოსტატი აბო ნერსე ერისთავთან ერთად ჩამოდის ქართლში, შეისწავლის ქართულ ენას, ინათლება და თბილისში მოწამეობრივად აღესრულება.',
    },
    keyConcepts: [
      {
        term: { en: '"In This Corner of the Earth" (National Apology)', ka: '„ყურესა ამას ქუეყანისასა“ — ეროვნული სიმტკიცე' },
        detail: {
          en: 'Chapter I addresses Georgian fear under Arab rule, declaring that living at the edge of Christendom does not diminish Kartli’s spiritual dignity.',
          ka: 'პირველ თავში საბანისძე ამხნევებს არაბობის ქვეშ შეშინებულ ქართველებს და ქადაგებს, რომ „ქვეყნის ყურეში“ ცხოვრება ქართველთა რწმენას ვერ გატეხს.',
        },
      },
      {
        term: { en: 'Voluntary Spiritual Journey & Transformation', ka: 'ბაღდადიდან ქრისტიანობისკენ — თავისუფალი არჩევანი' },
        detail: {
          en: 'Unlike forced conversions, Abo chooses Christianity through intellectual search, reading Scriptures in Georgian, and abandoning fear.',
          ka: 'აბოს მოქცევა თავისუფალი სულიერი ძიების ნაყოფია: ის სწავლობს ქართულ წიგნებს და საკუთარი ნებით ბრუნდება თბილისში.',
        },
      },
      {
        term: { en: 'Laborer of the Eleventh Hour', ka: '„მეთერთმეტე საათის მუშაკი“' },
        detail: {
          en: 'In Chapter IV, Ioane compares newly converted Abo to the Gospel parable of late-arriving vineyard workers who receive equal eternal reward.',
          ka: 'IV თავში იოვანე აბოს სახარების იგავის მეთერთმეტე საათის მუშაკს ადარებს — სხვებზე გვიან მოქცეულს, მაგრამ თანასწორად დაჯილდოებულს.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: '8th-Century Political Setting: Abbasid Caliphate & Nerse Eristavi',
          ka: 'VIII საუკუნის პოლიტიკური ვითარება: ნერსე ერისთავი და ბაღდადი',
        },
        body: {
          en: 'Kartli suffered heavy taxation ("ხარაჯა") under Abbasid Arab Emirs in Tbilisi. Nerse, Presiding Prince of Kartli, was imprisoned in Baghdad for three years under Caliph al-Mahdi; when freed, he brought young Arab perfumer Abo back to Tbilisi (~775 CE).',
          ka: 'არაბთა სახალიფოს მიერ ქართლის დაპყრობის ხანაში ნერსე ერისთავი სამ წელიწადს ბაღდადის ციხეში იჯდა. გათავისუფლების შემდეგ მან თბილისში წამოიყვანა თავისი ერთგული არაბი მსახური, 17–18 წლის ნელსაცხებელთა ოსტატი აბო.',
        },
        highlight: 'Jan 6, 786 CE · Martyrdom of Saint Abo in Tbilisi',
      },
      {
        heading: {
          en: 'Literary Artistry & Rhetorical Cadence',
          ka: 'მხატვრული სტილი და რიტორული სიმაღლე',
        },
        body: {
          en: 'Unlike Jakob’s spare 5th-century prose, Ioane Sabanisdze uses lyrical metaphors, rhythmic refrains ("ვინ არს..."), and theological hymns (Chapter IV’s "Praise of Saint Abo") reflecting mature 8th-century Georgian literary eloquence.',
          ka: 'იაკობ ხუცესის ლაკონური პროზისგან განსხვავებით, საბანისძე იყენებს ამაღლებულ რიტორიკას, ფილოსოფიურ მეტაფორებსა და პოეტურ ქებას (IV თავი).',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC exams closely test Chapter I’s patriotic defense of Georgian Christians, Abo’s itinerary (Baghdad → Tbilisi → Khazaria → Abkhazia → Tbilisi), the metaphor of the "11th-hour laborer", and the meaning of "მენელსაცხებლე" and "სარკინოზნი".',
      ka: 'NAEC-ში მოწმდება აბოს მარშრუტი (ბაღდადი–თბილისი–ხაზარეთი–აფხაზეთი–თბილისი), I თავის ეროვნულ-პატრიოტული პათოსი, „მეთერთმეტე საათის მუშაკის“ იგავი და არქაული ტერმინები.',
    },
    hagiographyChapters: [
      {
        id: 'abo-0',
        chapterLabel: { en: 'Prologue', ka: 'შესავალი (ეპისტოლე)' },
        title: { en: 'Correspondence Between Catholicos Samoel & Ioane', ka: 'სამოელ კათალიკოსის წერილი და იოვანეს პასუხი' },
        oldGeorgianText:
          'სამოელ ქრისტჱს მიერ ქართლისა კათალიკოზი სასურველსა ძმასა ჩუენსა და შვილსა სულიერსა იოვანეს საბანის-ძესა...\nგუესმა წამებაჲ წმიდისა ამის ახლისა მოწამისა ჰაბოჲსი; გულს-მოდგინედ აღწერე სიტყჳთა შენითა.',
        parallelModernKa:
          'ქართლის კათალიკოსი სამოელი წერილით მიმართავს განათლებულ მწიგნობარ იოვანე საბანისძეს და სთხოვს, უშუალოდ აღწეროს ახალი წმინდანის, აბოს წამება, რათა მომავალ თაობებს დარჩეს ნამდვილი სულიერი მაგალითი. იოვანე თავმდაბლად თანხმდება წინამძღვრის კურთხევას.',
        englishTranslation:
          'Catholicos Samoel writes to scholar Ioane Sabanisdze asking him to preserve the testimony of the "new martyr Abo" for future generations; Ioane humbly accepts the commission as spiritual obedience.',
        contextNote: {
          en: 'Establishes the historical immediacy of the text—written within a few years of Abo’s execution in 786 CE.',
          ka: 'წერილების არსებობა ადასტურებს, რომ თხზულება მოვლენებიდან ძალიან მალე დაიწერა (786–790 წწ.).',
        },
        glossaryTerms: [
          { term: 'გულს-მოდგინედ', meaning: { en: 'Diligently, wholeheartedly', ka: 'გულმოდგინებით, ბეჯითად' } },
          { term: 'სასურველი', meaning: { en: 'Beloved, esteemed', ka: 'საყვარელი, სასურველი' } },
        ],
      },
      {
        id: 'abo-1',
        chapterLabel: { en: 'Chapter I', ka: 'თავი I' },
        title: { en: 'Sermon to Kartli: "This Corner of the World"', ka: 'მოხსენებაჲ: „ყურესა ამას ქუეყანისასა“' },
        oldGeorgianText:
          'აწ უკუე საყუარელნო, ისმინეთ ჩემი... არა ხოლო ზეპირით ვიტყჳთ, არამედ ჩუენ, რომელნი-ესე ვართ ყურესა ამას ქუეყანისასა, სასწაულად გამოგჳჩნდა ახალი ესე მოწამჱ... და ნუ ვინ მომედგრდებით ძალითა ქრისტჱსითა შიშისაგან უღმრთოთაჲსა!',
        parallelModernKa:
          'იოვანე საბანისძე მიმართავს ქართველ ქრისტიანებს: არაბთა შემოსევებმა და გადასახადებმა ზოგს გული გაუტეხა და რჯულიც კი შეაცვლევინა („ვითარცა ლერწამნი ქართაგან ძლიერთა“). მაგრამ ქართლი, თუნდაც ქვეყნის განაპირა „ყურეში“ მდებარეობდეს, ქრისტეს მიერ არაა მივიწყებული — ამის დასტურად თავად არაბი ყმაწვილი აბო გამოგვიჩნდა წმინდანად.',
        englishTranslation:
          'Ioane exhorts his countrymen not to bend "like reeds in a fierce wind" under Abbasid pressure. Even in this distant corner of the world, Christ reveals new witnesses—most astonishingly an Arab youth who outshines those born Christian.',
        contextNote: {
          en: 'Famous metaphor of reeds shaking in the wind criticizes Georgians who yielded to Arab cultural/religious assimilation.',
          ka: '„ვითარცა ლერწამნი ქართაგან“ — საყვედურია მერყევი, დამპყრობლის კულტურას დამორჩილებული თანამემამულეების მიმართ.',
        },
        glossaryTerms: [
          { term: 'ყურე ქუეყანისაჲ', meaning: { en: 'Remote corner of the earth', ka: 'სამყაროს განაპირა მხარე, კუთხე' } },
          { term: 'მომედგრდება', meaning: { en: 'Grow weak, slacken', ka: 'მოდუნდება, დასუსტდება' } },
        ],
      },
      {
        id: 'abo-2',
        chapterLabel: { en: 'Chapter II', ka: 'თავი II' },
        title: { en: 'From Baghdad to Kartli, Khazaria & Baptism in Abkhazia', ka: 'აბოს ქართლში შემოსვლა, ხაზარეთი და ნათლისღება აფხაზეთში' },
        oldGeorgianText:
          'იყო ესე ნეტარი ჰაბო თესლით ისმაიტელი, ქალაქისა მისგან ბაღდადისა... და ვითარ მოიწია ქართლად, შეისწავლა მწიგნობრობაჲ ქართული... და მივიდა აფხაზეთად და მუნ ნათელ-იღო სახელითა მამისაჲთა და ძისაჲთა.',
        parallelModernKa:
          'ისმაიტელთა მოდგმის ბაღდადელი ჭაბუკი, ნელსაცხებელთა ოსტატი აბო, ნერსე ერისთავთან ერთად ჩამოდის თბილისში. აქ ის ღრმად ეცნობა ქართულ მწიგნობრობასა და წმინდა წერილს. როდესაც არაბთა რისხვის გამო ნერსე ჯერ ხაზარეთში, ხოლო შემდეგ ქრისტიანულ აფხაზეთში გარბის, აბო თან მიჰყვება, მდინარეში საიდუმლოდ ინათლება აფხაზეთში და მტკიცდება რწმენაში.',
        englishTranslation:
          'Born in Baghdad to an Arab family of perfumers, Abo travels with Nerse Eristavi to Tbilisi, masters the Georgian language and Gospels, accompanies Nerse into exile to Khazaria and Abkhazia, and receives baptism in Christian Abkhazia before returning openly to Tbilisi.',
        contextNote: {
          en: 'Notice why he waits until Abkhazia (free of Arab governors) to be baptized publicly, then chooses to return to Tbilisi despite the Abkhazian ruler’s warning.',
          ka: 'აფხაზეთის მთავარი აფრთხილებს აბოს არ დაბრუნდეს არაბთა ხელში, მაგრამ აბო ირჩევს ღია აღმსარებლობას თბილისში.',
        },
        glossaryTerms: [
          { term: 'ისმაიტელი', meaning: { en: 'Ishmaelite (Arab)', ka: 'არაბი (ისმაელის შთამომავალი)' } },
          { term: 'მენელსაცხებლე', meaning: { en: 'Perfumer / ointment maker', ka: 'ნელსაცხებლების დამამზადებელი ოსტატი' } },
          { term: 'ნათელ-იღო', meaning: { en: 'Was baptized', ka: 'მოინათლა' } },
        ],
      },
      {
        id: 'abo-3',
        chapterLabel: { en: 'Chapter III', ka: 'თავი III' },
        title: { en: 'Imprisonment, Trial Before the Emir & Martyrdom', ka: 'შეპყრობა, საპყრობილე და მოწამეობა ტფილისში' },
        oldGeorgianText:
          'და ვითარ წარადგინეს მსაჯულისა წინაშე, ჰრქუა მას ამირამან: „რად დაუტევე სჯული მამათა შენთაჲ?“ ხოლო წმიდამან ჰაბო მიუგო: „მე მონაჲ ვარ ქრისტჱსი, და ვერ განმაშოროთ სიყუარულსა მისსა!“',
        parallelModernKa:
          'თბილისში დაბრუნებული აბო სამი წლის განმავლობაში დაუფარავად ქადაგებს. მტრებმა დაასმინეს არაბ ამირასთან. ციხეში ჩასმისას ქრისტიანი ქართველები და იოანე ავტორიც ნახულობენ მას. მსაჯული ამაოდ ცდილობს ოქრო-ვერცხლითა და მუქარით გადაიბიროს ჭაბუკი; 786 წლის 6 იანვარს აბოს თავს ჰკვეთენ, ხოლო მისი ნეშტი ძვლებითურთ დაწვეს და მტკვარში გაფანტეს — რაზეც ღამით სასწაულებრივი ნათლის სვეტი გაბრწყინდა.',
        englishTranslation:
          'Denounced to Tbilisi’s Emir, Abo rejects wealth and threats alike, confessing Christ boldly. After nine days in prison praying and distributing his goods to the poor, he is beheaded on January 6, 786 CE; his remains are burned and cast into the Mtkvari River, where a luminous pillar appears over the water.',
        contextNote: {
          en: 'Emir orders the ashes thrown in the Mtkvari specifically to prevent Christians from venerating relics—yet the heavenly light defeats that aim.',
          ka: 'ამირამ ნეშტი დაწვა და მტკვარში ჩაყარა წმინდა ნაწილების თაყვანისცემის აღსაკვეთად, მაგრამ ღვთიურმა ნათელმა აბო განადიდა.',
        },
        glossaryTerms: [
          { term: 'მტარვალი', meaning: { en: 'Executioner, cruel tyrant', ka: 'ჯალათი, მჩაგვრელი მმართველი' } },
          { term: 'სარკინოზნი', meaning: { en: 'Saracens (medieval term for Arabs)', ka: 'არაბები, მაჰმადიანები' } },
          { term: 'საკანდელი / სუეტი ნათლისაჲ', meaning: { en: 'Pillar of light', ka: 'ციდან გარდამოსული სინათლის სვეტი' } },
        ],
      },
      {
        id: 'abo-4',
        chapterLabel: { en: 'Chapter IV', ka: 'თავი IV' },
        title: { en: 'Panegyric Hymn: "Laborer of the Eleventh Hour"', ka: 'სანატრელი მოწამის ქება — „მეთერთმეტე საათის მუშაკი“' },
        oldGeorgianText:
          'გიხაროდენ, ღირსო მარტჳლო ჰაბო, მუშაკო მეთერთმეტისა ჟამისაო! რამეთუ ვითარცა პირველთა მათ მოიღე სასყიდელი სულისა შენისაჲ და მცველ ექმენ ქალაქსა ამას ტფილისსა.',
        parallelModernKa:
          'მეოთხე თავი ლირიკულ-ჰიმნოგრაფიული ქებაა: იოვანე საბანისძე განადიდებს აბოს, როგორც ქართლისა და თბილისის მფარველსა და მეოხს. იგი მას ადარებს სახარების მეთერთმეტე საათის მუშაკს (რომელიც გვიან მოვიდა ვენახში, მაგრამ სხვების ტოლი საზღაური მიიღო), აგრეთვე პავლე მოციქულს და მოუწოდებს მორწმუნეებს მარად იზეიმონ მისი ხსენება.',
        englishTranslation:
          'In a majestic hymn, Ioane acclaims Abo as Tbilisi’s new patron and "laborer of the eleventh hour"—born far away yet uniting with Georgia in spirit, proving Christian faith transcends ethnicity.',
        contextNote: {
          en: 'Shows Ioane’s universal humanism: an Arab becomes Georgia’s beloved patron saint through free spiritual conviction.',
          ka: 'აბოს არაბი წარმოშობა ხაზს უსვამს ქრისტიანული მოძმეობის უნივერსალურობასა და სულიერ ნათესაობას.',
        },
        glossaryTerms: [
          { term: 'მარტჳლი', meaning: { en: 'Martyr / witness', ka: 'მოწამე, რწმენისთვის თავდადებული' } },
          { term: 'მეოხი', meaning: { en: 'Intercessor, protector', ka: 'მფარველი, შუამდგომელი ღვთის წინაშე' } },
        ],
      },
    ],
  },

  // ===================== 3. GRIGOL KHANDZTELI =====================
  {
    id: 'lit-grigol',
    subjectId: 'literature',
    title: {
      en: 'Giorgi Merchule: "Life of Grigol Khandzteli" (Full Episodes)',
      ka: 'გიორგი მერჩულე: „გრიგოლ ხანძთელის ცხოვრება“ (თავები და ლექსიკონი)',
    },
    subtitle: {
      en: 'From 9th-century Klarjeti monastic renewal to Ashot Kurapalat & the Javakheti Council (951 CE)',
      ka: 'X საუკუნის დიდი ძეგლი: კლარჯეთის უდაბნოს მონასტრები, აშოტ კურაპალატი და ტაო-კლარჯეთის აღორძინება',
    },
    eraOrDomain: {
      en: '10th c. CE · Monastic Life',
      ka: 'X ს. (951 წ.) · ცხოვრებაჲ',
    },
    readingMinutes: 22,
    overview: {
      en: 'Written in 951 CE by Giorgi Merchule, "The Life of Grigol Khandzteli" shifts Georgian hagiography from martyrdom to constructive nation-building. Operating in Tao-Klarjeti under Prince Ashot I Kurapalat, Abbot Grigol founded Khandzta, Shatberdi, and a federation of Twelve Monasteries—asserting moral authority even over monarchs and unifying Georgian cultural memory.',
      ka: '951 წელს გიორგი მერჩულის მიერ დაწერილი „გრიგოლ ხანძთელის ცხოვრება“ აცოცხლებს IX–X საუკუნეების ტაო-კლარჯეთის სულიერ და კულტურულ აღმავლობას. ხანძთისა და შატბერდის დამფუძნებელი მამა გრიგოლი არა მარტო დიდი ასკეტი, არამედ ქვეყნის სულიერი მშენებელი და მეფე-მთავართა ზნეობრივი მამხილებელია.',
    },
    keyConcepts: [
      {
        term: { en: 'Moral Primacy of Spiritual Authority', ka: 'სულიერი ხელისუფლების უზენაესობა მეფეებზე' },
        detail: {
          en: 'Grigol reminds King Ashot Kurapalat ("არა მე მოვიყვანე ხორციელად...") that rulers owe moral accountability before God and ecclesiastical law.',
          ka: 'აშოტ კურაპალატთან ურთიერთობაში გრიგოლი უშიშრად ამხელს სამეფო ცოდვებსაც (მხევლის ეპიზოდი) და იცავს ზნეობრივ წესრიგს.',
        },
      },
      {
        term: { en: 'Spiritual Definition of "Kartli"', ka: '„ქართლად ფრიადი ქუეყანაჲ აღირაცხების...“' },
        detail: {
          en: 'Merchule preserves the immortal linguistic-cultural creed defining Georgia everywhere Georgian liturgy is celebrated.',
          ka: 'გიორგი მერჩულის ფორმულა აერთიანებს დაშლილ სამთავროებს ქართული ენისა და ღვთისმსახურების გარშემო.',
        },
      },
      {
        term: { en: 'Tao-Klarjeti Monastic Renaissance', ka: 'ტაო-კლარჯეთის „ათორმეტი უდაბნო“ და მწიგნობრობა' },
        detail: {
          en: 'Khandzta, Shatberdi, Opiza, and Midznadzori became centers of manuscript copying, theology, stone architecture, and political renewal.',
          ka: 'ხანძთა და შატბერდი იქცა ქართული წიგნთსაცავების, კალიგრაფიისა და ეროვნული აღორძინების კერებად.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'The Spiritual Creed of Georgia (951 CE)',
          ka: 'ეროვნული ერთიანობის ფორმულა ტექსტში',
        },
        body: {
          en: 'Giorgi Merchule’s golden definition—"ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების"—replaced fragmented feudal borders with shared language and liturgy.',
          ka: 'მერჩულეს ცნობილი განსაზღვრება საუკუნეებით ადრე ჩამოაყალიბა ენობრივ-კულტურული ეროვნული ერთობის პრინციპი.',
        },
        highlight: '„ქართლად ფრიადი ქუეყანაჲ აღირაცხების...“',
      },
      {
        heading: {
          en: 'Key Companions & Historical Figures',
          ka: 'გრიგოლის თანამოსაგრეები და ისტორიული პირები',
        },
        body: {
          en: 'Saba Ishkhneli, Tevdore (Nedzvi), Kristepore (Kvirkvetsminda), Mother Pebronia (Mere nunnery), Ashot I Kurapalat, his sons Bagrat and Guaram, Catholicos Arsen, and Bishop Eprem Matskvereli.',
          ka: 'საბა იშხნელი, თევდორე, ქრისტეფორე, დედა ფებრონია, აშოტ დიდი კურაპალატი, ბაგრატ და გურგენ მთავრები, არსენ კათალიკოსი და ეფრემ მაწყვერელი.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC exams heavily feature Grigol’s birth & humility, Khuedios the hermit of Khandzta, the Ashot & Queen/Pebronia moral clash, the definition of "Kartli", and the Javakheti Council episode involving Catholicos Arsen and Eprem.',
      ka: 'NAEC-ში განსაკუთრებით მოწმდება ხუედიოს მეუდაბნოის ეპიზოდი, აშოტ კურაპალატისა და დედა ფებრონიას დიალოგი, მერჩულეს ფორმულა „ქართლად ფრიადი ქუეყანაჲ...“ და ჯავახეთის კრება.',
    },
    hagiographyChapters: [
      {
        id: 'grig-1',
        chapterLabel: { en: 'Episode I', ka: 'ნაწილი I' },
        title: { en: 'Noble Birth & Flight from Forced Bishopric', ka: 'წარმომავლობა, აღზრდა და ეპისკოპოსობაზე უარის თქმა' },
        oldGeorgianText:
          'ესე ნეტარი მამაჲ ჩუენი გრიგოლ იყო ძჱ წარჩინებულთა და მართლმორწმუნეთა მშობელთაჲ, გაზრდილი სახლსა შინა ნერსე ერისთავისასა...\nხოლო ოდეს ინებეს ხელთ-დასხმაჲ მისი ეპისკოპოსად, ფარულად ივლტოდა სიბრძნითა თჳსითა კლარჯეთისა უდაბნოთა.',
        parallelModernKa:
          'წარჩინებულ ოჯახში დაბადებული გრიგოლი ნერსე ერისთავის კარზე აღიზარდა და ღრმად შეისწავლა როგორც საეკლესიო, ისე საერო და ფილოსოფიური მწიგნობრობა. მღვდლად კურთხევის შემდეგ დიდებულებმა მისი ეპისკოპოსად დასმა განიზრახეს, მაგრამ თავმდაბალმა გრიგოლმა პატივმოყვარეობას უდაბნოში განმარტოება არჩია და სამ თანამოაზრესთან ერთად კლარჯეთს გაეშურა.',
        englishTranslation:
          'Raised at Nerse Eristavi’s court and famed for learning and chastity, Grigol is urged to become a bishop—yet out of humility he secretly flees worldly honor with three companions (Saba, Tevdore, Kristepore) to the wilderness of Klarjeti.',
        contextNote: {
          en: 'Notice the opening characterization of ideal monastic balance: noble education paired with deep humility ("სიმდაბლე").',
          ka: 'დასაწყისშივე ჩანს იდეალური სულიერი ლიდერის სახე — უმაღლესი განათლება და სრული უანგარობა.',
        },
        glossaryTerms: [
          { term: 'ივლტოდა', meaning: { en: 'Fled, departed secretly', ka: 'გაიქცა, გაეცალა' } },
          { term: 'უდაბნო', meaning: { en: 'Monastic wilderness / desert monastery', ka: 'განმარტოებული სამონასტრო ადგილი' } },
        ],
      },
      {
        id: 'grig-2',
        chapterLabel: { en: 'Episode II', ka: 'ნაწილი II' },
        title: { en: 'Opiza, Hermit Khuedios & Founding of Khandzta', ka: 'ოპიზა, ბერი ხუედიოსი და ხანძთის დაარსება' },
        oldGeorgianText:
          'პირველად მივიდეს ოპიზას და მერმე მიიწინეს კლდოვანსა მას ხანძთასა, სადა-იგი მკჳდრ იყო მარტომყოფი ბერი ხუედიოს... და აღაშენეს სენაკები ფიცხელთა კლდეთა ზედა ძალითა მადლისაჲთა.',
        parallelModernKa:
          'ოპიზის მონასტერში ორწლიანი მოღვაწეობის შემდეგ გრიგოლს ბერი ხუედიოსი ეცხადება წინასწარხილვით და გადასცემს კლდოვან ხანძთას. ძმებმა უბრალო ნაჯახითა და დიდი შრომით ააშენეს ხის ეკლესია და სენაკები; გაჩნდა მკაცრი სამონასტრო ტიპიკონი („ხანძთის წესი“), რომელიც გრიგოლმა საბაწმინდისა და ბიზანტიის მონასტრების გამოცდილებითაც შეამკო.',
        englishTranslation:
          'After two years at Opiza, aged hermit Khuedios receives a vision and welcomes Grigol to rugged Khandzta. Carving cells into steep cliffs with meager tools, Grigol founds a disciplined monastic brotherhood whose rule draws on Jerusalem’s Mar Saba.',
        contextNote: {
          en: 'Gabriel Daphanchuli—a local noble—provides material support while asking only for spiritual prayers in return, modeling ideal feudal-church cooperation.',
          ka: 'აზნაური გაბრიელ დაფანჩული ეხმარება მონასტერს მატერიალურად, სანაცვლოდ კი მხოლოდ სულიერ ლოცვას ითხოვს.',
        },
        glossaryTerms: [
          { term: 'მარტომყოფი', meaning: { en: 'Solitary anchorite / hermit', ka: 'განდეგილი ბერი' } },
          { term: 'ტიპიკონი / წესი', meaning: { en: 'Monastic charter / rule', ka: 'მონასტრის შინაგანაწესი' } },
        ],
      },
      {
        id: 'grig-3',
        chapterLabel: { en: 'Episode III', ka: 'ნაწილი III' },
        title: { en: 'Ashot I Kurapalat & The Shatberdi Charter', ka: 'აშოტ დიდი კურაპალატი და შატბერდის აღმშენებლობა' },
        oldGeorgianText:
          'და ვითარ შევიდა ნეტარი გრიგოლ პალატად, აღდგა აშოტ კურაპალატი ტახტით თჳსით და წინა მიეგება სიმდაბლით დიდით...\nდა მოსცა მონასტერსა შატბერდისაჲ უხუებით შესაწირავი მრავალი.',
        parallelModernKa:
          'როდესაც გაიგო ხანძთის მშენებლობის შესახებ, ტაო-კლარჯეთის ხელმწიფემ აშოტ დიდმა კურაპალატმა დიდი პატივით მიიღო გრიგოლი და მონასტრებს ფართო მიწები და შატბერდის ადგილები უბოძა. აშოტმა აღიარა, რომ მიწიერი ხელმწიფება სულიერ საძირკველზე დგას, რის გამოც შატბერდი ქართული მწიგნობრობის („შატბერდის კრებული“) მძლავრ კერად იქცა.',
        englishTranslation:
          'Prince Ashot I Kurapalat rises from his throne to greet Grigol barefoot in humility, granting rich lands and founding Shatberdi Monastery—soon home to Georgia’s monumental manuscript schools.',
        contextNote: {
          en: 'Symbolic inversion of power: the monarch bows to the monk, showing spiritual authority sustains political legitimacy.',
          ka: 'ხელმწიფე ფეხზე უდგება სულიერ მამას — ძალაუფლება ემორჩილება სიმართლეს.',
        },
        glossaryTerms: [
          { term: 'კურაპალატი', meaning: { en: 'High Byzantine imperial court title borne by Bagratid rulers', ka: 'ბიზანტიური უმაღლესი საკარისკაცო ტიტული' } },
          { term: 'შესაწირავი', meaning: { en: 'Endowment, donation', ka: 'შეწირული ქონება, მამული' } },
        ],
      },
      {
        id: 'grig-4',
        chapterLabel: { en: 'Episode IV', ka: 'ნაწილი IV' },
        title: { en: 'Rebuking Ashot’s Sin & Mother Pebronia’s Resolve', ka: 'მეფის მხილება: აშოტი, მხევალი და დედა ფებრონია' },
        oldGeorgianText:
          'არა ჯერ არს შენდა გულის-თქუმაჲ იგი... რამეთუ მეფჱ ხარ და მრავალთა მაგალით!\nხოლო დედამან ფებრონია შეჰკრა გულსა თჳსსა კლიტენი წყალობისანი და არა მისცა ქალი იგი მთავარსა.',
        parallelModernKa:
          'უძლიერეს ფსიქოლოგიურ ეპიზოდში აშოტ კურაპალატს სასახლეში შემოჰყავს სიძვის დედაკაცი. გრიგოლი უშიშრად ამხელს ხელმწიფეს ცოდვის გამო და მისი თანხმობით ქალს მერეს დედათა მონასტერში, მკაცრი დედა ფებრონიას მფარველობაში გადაჰყავს. როდესაც დამწუხრებული აშოტი ღამით მონასტერში მიდის მის დასაბრუნებლად, ფებრონია უარით ისტუმრებს კურაპალატს, და მეფე შეინანებს: „ნეტარ არს კაცი, რომელი არღარა ცოცხალ არს!“',
        englishTranslation:
          'When Ashot keeps a concubine at court, Grigol publicly confronts the prince and rescues the woman to Mere convent under abbess Pebronia. When heartbroken Ashot begs to see her, Pebronia shuts the gate—prompting Ashot’s remorseful respect.',
        contextNote: {
          en: 'One of the most cited episodes on NAEC exams—highlights female spiritual dignity (Mother Pebronia) equal to Grigol’s.',
          ka: 'დედა ფებრონიას უშიშარი სიმტკიცე აშოტის წინაშე ჰაგიოგრაფიაში ქალის სულიერი ძალის ბრწყინვალე ნიმუშია.',
        },
        glossaryTerms: [
          { term: 'მხილება', meaning: { en: 'Moral rebuke / exposing wrongdoing', ka: 'სიმართლის პირდაპირ თქმა, დანაშაულის გამოაშკარავება' } },
          { term: 'კლიტე', meaning: { en: 'Key, lock', ka: 'გასაღები, საკეტი' } },
        ],
      },
      {
        id: 'grig-5',
        chapterLabel: { en: 'Episode V', ka: 'ნაწილი V' },
        title: { en: 'The Definition of Georgia & Twelve Monasteries', ka: 'მერჩულეს ფორმულა და „ათორმეტი უდაბნო“' },
        oldGeorgianText:
          'ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების.',
        parallelModernKa:
          'გიორგი მერჩულე აყალიბებს ქართული სახელმწიფოებრივი თვითშეგნების ოქროს წესს: „ქართლად ითვლება ყოველი ვრცელი ქვეყანა, სადაც ქართულ ენაზე აღევლინება წირვა-ლოცვა“. ტაო-კლარჯეთში ყალიბდება თორმეტი მონასტრის (ხანძთა, შატბერდი, ოპიზა, იშხანი, ბერთა, წყაროსთავი, მიძნაძორი, პარეხი...) ერთიანი სულიერი ქსელი.',
        englishTranslation:
          'Merchule articulates the cultural charter of Georgia: all lands where liturgy and prayer sound in Georgian constitute "Kartli," uniting Tao-Klarjeti’s Twelve Monasteries into a single cultural renaissance.',
        contextNote: {
          en: 'Only "კჳრიელეისონ" remained in Greek while every liturgical prayer unified East and West Georgia culturally.',
          ka: 'მხოლოდ „კვირიელეისონი“ ითქმოდა ბერძნულად, მთელი ღვთისმსახურება კი ქართული ენის გარშემო აერთიანებდა ქვეყანას.',
        },
        glossaryTerms: [
          { term: 'ფრიადი', meaning: { en: 'Vast, great, abundant', ka: 'ვრცელი, დიდი, მრავალი' } },
          { term: 'ჟამის წირვა', meaning: { en: 'Celebration of the Eucharist / Divine Liturgy', ka: 'წირვის შესრულება' } },
        ],
      },
      {
        id: 'grig-6',
        chapterLabel: { en: 'Episode VI', ka: 'ნაწილი VI' },
        title: { en: 'Javakheti Council: Catholicos Arsen & Eprem', ka: 'ჯავახეთის კრება, არსენ კათალიკოსი და ეფრემ მაწყვერელი' },
        oldGeorgianText:
          'შეკრბეს ეპისკოპოსნი ჯავახეთს არსენის კათალიკოზობისათჳს, ხოლო ეფრემ მაწყუერელი იტყოდა უჯერობასა მისსა, ვიდრე არა იხილა სასწაული სუეტისაჲ მამისა გრიგოლისაგან.',
        parallelModernKa:
          'დიდებულ მირიანის ძის, არსენის კათალიკოსად კურთხევას მისი ძველი მეგობარი ეფრემ მაწყვერელი შეეწინააღმდეგა გუარამ მამფალის გავლენით. ჯავახეთის საეკლესიო კრებაზე ჩამოსული ხანძთელი ბერი გრიგოლი ლოცვით შერიგებს ორ მოძმეს (ღვთიური ნათლის სვეტით ეფრემი რწმუნდება არსენის ღირსებაში) და აღადგენს ეკლესიის ერთიანობას.',
        englishTranslation:
          'At the tense Javakheti synod dividing rival Bagratid factions over Catholicos Arsen’s legitimacy, aged Grigol intervenes—reconciling Arsen and Bishop Eprem through moral wisdom and visible grace, shielding the church from feudal schism.',
        contextNote: {
          en: 'Shows how Grigol mediated between secular princes (Guaram Mampali) and church independence.',
          ka: 'ეპიზოდი გვიჩვენებს ეკლესიის დამოუკიდებლობის დაცვას საერო მთავრების ჩარევისგან.',
        },
        glossaryTerms: [
          { term: 'მაწყუერელი', meaning: { en: 'Bishop of Atskuri', ka: 'აწყურის ეპისკოპოსი' } },
          { term: 'უჯერობა', meaning: { en: 'Impropriety / unworthiness', ka: 'უწესობა, შეუფერებლობა' } },
        ],
      },
      {
        id: 'grig-7',
        chapterLabel: { en: 'Episode VII', ka: 'ნაწილი VII' },
        title: { en: 'Spiritual Disciples & Miracle of the Unlit Candle', ka: 'მოწაფეები და ანთებული სანთლის სასწაული' },
        oldGeorgianText:
          'ხოლო საცნაურ არს, რამეთუ ლოცვაჲ ნეტარისა გრიგოლისი აღანთებდა სანთელთა ბნელსა შინა სენაკისასა.',
        parallelModernKa:
          'გრიგოლის მოღვაწეობა განაგრძეს გამორჩეულმა მოწაფეებმა: თევდორე და ქრისტეფორე ნეძვისა და კვირიკეწმინდის დამაარსებლები გახდნენ, საბა იშხნელი — იშხნის აღმდგენელი. გადმოცემით, უსასყიდლო ღამის ლოცვისას გრიგოლის მზერა ან ნებართვა სასწაულებრივად ანთებდა ჩამქრალ სანთლებს.',
        englishTranslation:
          'Grigol’s spiritual sons expand monastic schools throughout Samtskhe and Tao, while chronicles record luminous miracles symbolizing the inner light of his lifelong vigil.',
        contextNote: {
          en: 'Bridges Tao-Klarjeti monasticism eastward into Kartli and Samtskhe.',
          ka: 'ხანძთის სკოლა ასაზრდოებს სრულიად საქართველოს საეკლესიო და კულტურულ ცხოვრებას.',
        },
        glossaryTerms: [
          { term: 'საცნაური', meaning: { en: 'Manifest, clearly known', ka: 'ცხადი, აშკარა' } },
          { term: 'მოწაფე', meaning: { en: 'Spiritual disciple', ka: 'სულიერი შვილი, მოსწავლე' } },
        ],
      },
      {
        id: 'grig-8',
        chapterLabel: { en: 'Episode VIII', ka: 'ნაწილი VIII' },
        title: { en: 'Testament, Repose at 102 & Legacy (951 CE)', ka: 'სულიერი ანდერძი, აღსასრული და 951 წლის ძეგლი' },
        oldGeorgianText:
          'შეჰვედრა სული თჳსი უფალსა ას და ორისა წლისამან, და დაუტევა ძმობაჲ თჳსი სიმტკიცესა შინა მშჳდობისასა.',
        parallelModernKa:
          '102 წლის ღრმა მოხუცებულობაში მყოფი გრიგოლი მოუწოდებს ხანძთისა და შატბერდის ძმებს, უანდერძებს ერთმანეთის სიყვარულს, უპოვარებასა და შრომას, რის შემდეგაც მშვიდად მიაბარებს სულს უფალს (დაახლ. 861 წ.). 90 წლის შემდეგ, 951 წელს, გიორგი მერჩულე ამ დიდებულ ცხოვრებას აღწერს.',
        englishTranslation:
          'At age 102, Grigol gathers the brethren of Khandzta and Shatberdi, charging them to guard humility, love, and discipline before passing away peacefully (~861 CE). Ninety years later, in 951 CE, Giorgi Merchule records this monument.',
        contextNote: {
          en: 'Know the date of composition: 951 CE ("ხოლო წერილ იქმნა ცხორებაჲ ესე დასაბამითგან წელთა...").',
          ka: 'დაიმახსოვრე თხზულების დაწერის ზუსტი წელი: 951 წელი.',
        },
        glossaryTerms: [
          { term: 'უპოვარება', meaning: { en: 'Voluntary poverty / detachment from wealth', ka: 'ქონებაზე უარის თქმა' } },
          { term: 'დასაბამითგან', meaning: { en: 'From the creation of the world (chronological era)', ka: 'სამყაროს შექმნიდან (ქართული ქორონიკონული ათვლა)' } },
        ],
      },
    ],
  },

  // ===================== 4. GRAMMAR: PHONETICS & MORPHOLOGY =====================
  {
    id: 'lit-grammar-phonetics-morphology',
    subjectId: 'literature',
    title: {
      en: 'Georgian Grammar: Phonetics & Morphology',
      ka: 'ქართული ენის გრამატიკა: ფონეტიკა და მორფოლოგია',
    },
    subtitle: {
      en: '33-letter sound system, consonant triads, syncope/truncation, 7 noun cases & polypersonal verbs',
      ka: 'ბგერათა სისტემა, სამეულები, კუმშვა-კვეცა, ბრუნება და ზმნის მორფოლოგიური კატეგორიები',
    },
    eraOrDomain: {
      en: 'Phonetics · Morphology',
      ka: 'ფონეტიკა · მორფოლოგია',
    },
    readingMinutes: 18,
    overview: {
      en: 'Georgian features a phonemic 33-letter alphabet (5 vowels, 28 consonants), rich triads of voiced/aspirated/ejective stops, predictable noun-stem vowel syncope (კუმშვა) and truncation (კვეცა), seven grammatical cases, and a polypersonal verb system built around 11 screeves (მწკრივები) and three series.',
      ka: 'თანამედროვე ქართულ ენას აქვს 33 ბგერა-ასო (5 ხმოვანი, 28 თანხმოვანი), მკაფიო მჟღერი-ფშვინვიერი-მკვეთრი თანხმოვანთა სამეულები, სახელთა 7-ბრუნიანი სისტემა კუმშვა-კვეცის კანონებით და უნიკალური მრავალპირიანი ზმნა 3 სერიითა და 11 მწკრივით.',
    },
    keyConcepts: [
      {
        term: { en: 'Phonetics: Consonant Triads & Syncope', ka: 'ფონეტიკა: თანხმოვანთა სამეულები და კუმშვა' },
        detail: {
          en: 'Stops group in triads (voiced / aspirated / glottalized ejective: ბ–ფ–პ, დ–თ–ტ, გ–ქ–კ, ძ–ც–წ, ჯ–ჩ–ჭ); vowels ა, ე, ო inside final syllables syncopate (მეგობარი → მეგობრის).',
          ka: 'ხშული თანხმოვნები ქმნის სამეულებს; კუმშვადი ფუძეები ნათესაობით-მოქმედებით-ვითარებით ბრუნვებში კარგავენ ა, ე, ო ხმოვანს.',
        },
      },
      {
        term: { en: 'Nominal Declension & Truncation (კვეცა)', ka: 'სახელთა ბრუნება და ფუძის კვეცა' },
        detail: {
          en: 'Vowel-final nouns in -ა and -ე truncate in Genitive/Instrumental (დედა → დედის, მთვარე → მთვარის), while -ო and -უ stems remain untruncated (წყარო → წყაროსი).',
          ka: '-ა და -ე ხმოვანფუძიანი სახელები იკვეცება (დედა → დედის), ხოლო -ო და -უ ფუძეები უკვეცელია (წყარო → წყაროსი).',
        },
      },
      {
        term: { en: 'Verb Polypersonality, Version & Screeves', ka: 'ზმნის პირიანობა, ქცევა და მწკრივები' },
        detail: {
          en: 'One verb encodes up to 3 persons simultaneously (გ-ი-წერ-თ = I write it to you-pl.) across 11 screeves grouped into Present, Aorist, and Perfect series.',
          ka: 'ზმნა ითავსებს სუბიექტისა და ობიექტების პირის ნიშნებს, ქცევას (ა-/ი-/უ-), გვარსა და 11 მწკრივს.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Harmonic Consonant Clusters & Assimilation',
          ka: 'თანხმოვანთა ჰარმონიული კომპლექსები და ასიმილაცია',
        },
        body: {
          en: 'In Georgian clusters, a labial/alveolar stop harmonizes with a velar/uvular partner (ტყ, წყ, ჩხ, ცხ, ფხ). Progressive/regressive devoicing explains spelling pitfalls like მტკიცე vs სდუმს (not *ზდუმს) or სწორი vs *ზწორი.',
          ka: 'ქართულში წინაენისმიერი და უკანაენისმიერი თანხმოვნები ჰარმონიულ ჯგუფებად ერთიანდება (წყ, ტყ, ცხ, ჩხ); დამაგრებული ასიმილაციის წესით ვწერთ „სწორი“, „სდუმს“, „მტკიცე“.',
        },
        highlight: 'სამეულები: ბ-ფ-პ · დ-თ-ტ · გ-ქ-კ · ძ-ც-წ · ჯ-ჩ-ჭ',
      },
      {
        heading: {
          en: 'The 7 Georgian Cases & Postpositions',
          ka: 'შვიდი ბრუნვა და თანდებულთა ბრუნვაზე დართვა',
        },
        body: {
          en: '1. Nominative (-ი / Ø), 2. Ergative (-მა / -მ), 3. Dative (-ს), 4. Genitive (-ის / -ს), 5. Instrumental (-ით / -თ), 6. Adverbial (-ად / -დ), 7. Vocative (-ო / -ვ). Remember: -ში, -ზე, -თან attach to Dative; -გან, -თვის, -ებრ attach to Genitive.',
          ka: 'ბრუნვები: სახელობითი (-ი), მოთხრობითი (-მა/-მ), მიცემითი (-ს), ნათესაობითი (-ის), მოქმედებითი (-ით), ვითარებითი (-ად), წოდებითი (-ო). -ში/-ზე/-თან მიცემითს ერთვის, -გან/-თვის — ნათესაობითს.',
        },
      },
    ],
    naecFocus: {
      en: 'NAEC Text Editing frequently hides errors in syncope/truncation (მაგ: *ამბავიდან instead of ამბიდან, *ფანჯარას ნაცვლად ფანჯრის), 3rd-person indirect object markers ჰ-/ს-, and plural vowel-stem forms.',
      ka: 'NAEC-ის რედაქტირებაში ხშირია კუმშვა-კვეცის შეცდომები (მაგ., „სახლის“ vs *სახლას, „ქარხნის“ vs *ქარხანის), ასევე ზმნის პირის ნიშნებისა (ჰ-/ს-) და თანდებულების არასწორი გამოყენება.',
    },
    grammarSections: [
      {
        id: 'gram-phonetics',
        branch: 'phonetics',
        title: {
          en: 'Phonetics & Sound Alternations (ფონეტიკა)',
          ka: 'ფონეტიკა: ხმოვნები, თანხმოვნები და ბგერათცვლილებები',
        },
        summary: {
          en: 'Georgian has 5 simple vowels (ა ე ი ო უ) and 28 consonants without vowel length or grammatical gender. Phonetic laws govern syncope, truncation, and consonant assimilation.',
          ka: 'ქართულში 5 ხმოვანი და 28 თანხმოვანია. თანხმოვნები იყოფა ხშულებად და ნაპრალოვნებად, ხოლო ბგერითი პროცესები (კუმშვა, კვეცა, ასიმილაცია) პირდაპირ განსაზღვრავს მართლწერას.',
        },
        rules: [
          {
            id: 'ph-rule-1',
            title: { en: 'Syncope of Final-Syllable Vowels (კუმშვა)', ka: 'ფუძის კუმშვა (ა, ე, ო ხმოვნის ამოვარდნა)' },
            formulaOrPattern: 'CVC + ის → CC + ის (when medial vowel is ა / ე / ო before ნ, რ, ლ, მ)',
            explanation: {
              en: 'In consonant-stem nouns ending in -არ, -ალ, -ან, -ამ, -ემ, -ომ, the vowel drops in Genitive, Instrumental, Adverbial, and -ებ- plural.',
              ka: 'თანხმოვანფუძიან სიტყვებში ბოლო მარცვლის ა, ე ან ო ხმოვანი ამოვარდება ნათესაობით, მოქმედებით, ვითარებით ბრუნვებსა და -ებ- მრავლობითში.',
            },
            correctExample: 'მეგობარი → მეგობრის, მეგობრები · ქარხანა → ქარხნის · კალამი → კალმით',
            incorrectExample: 'მეგობარის, ქარხანას (ნათ.), კალამით, წერილების ნაცვლად *მეგობარები',
            naecTip: {
              en: 'Watch out: „მამული“ and „სტუმარი“ behave differently—„სტუმრის“ syncopates, whereas „მამულის“ does NOT (უ never syncopates).',
              ka: 'დაიმახსოვრე: ი და უ ხმოვნები არასოდეს იკუმშება (მამულის, ყვავილის)!',
            },
          },
          {
            id: 'ph-rule-2',
            title: { en: 'Assimilation & Voicing Before Suffixes', ka: 'თანხმოვანთა ასიმილაცია და დისიმილაცია' },
            formulaOrPattern: 'ს- + voiced dental/alveolar vs ზ- · რ...რ → რ...ლ (დისიმილაცია)',
            explanation: {
              en: 'Consonant clusters harmonize in voicing or place; r + r inside a root + suffix often dissimilates the suffix r → l (მაგ: ძმარ-ური → ძმრული არა, მთვარე → მთვრალი).',
              ka: 'ორი „რ“-ს თავყრისას მეორე „რ“ ხშირად „ლ“-დ გარდაიქმნება (დისიმილაცია), ხოლო „ბ“ ზოგჯერ „ვ“-ს ემსგავსება ან წინამდებარე ბგერას ეგუება.',
            },
            correctExample: 'სწორი, სტუმარი, მფრინავი (არა მპრინავი), ბრძოლის, მსახურის',
            incorrectExample: 'ზწორი, სთუმარი, მბრინავი, ხვალინდერი (უნდა ხვალინდელი)',
            naecTip: {
              en: 'Adjectival suffixes -ურ / -ულ: roots containing „რ“ take „-ულ“ (გმირული, ქართული, მშობლიური).',
              ka: 'ფუძეში „რ“-ს არსებობისას იწერება -ულ სუფიქსი: გმირული, ფერული, ქართული.',
            },
          },
        ],
        quickCheck: {
          prompt: {
            en: 'Which pair of Genitive singular forms follows Georgian syncope rules accurately?',
            ka: 'რომელ ვარიანტშია სწორად ნაწარმოები ნათესაობითი ბრუნვა კუმშვა-კვეცის წესით?',
          },
          options: [
            { en: 'მეგობარის, ფანჯარის, მამულის', ka: 'მეგობარის, ფანჯარის, მამულის' },
            { en: 'მეგობრის, ფანჯრის, მამულის', ka: 'მეგობრის, ფანჯრის, მამულის' },
            { en: 'მეგობრის, ფანჯარასი, მამლის', ka: 'მეგობრის, ფანჯარასი, მამლის' },
            { en: 'მეგობარისი, ფანჯრის, მამულისი', ka: 'მეგობარისი, ფანჯრის, მამულისი' },
          ],
          correctIndex: 1,
          explanation: {
            en: 'მეგობარი → მეგობრის (ა syncopates), ფანჯარა → ფანჯრის (both truncated & syncopated), while მამული preserves უ (მამულის).',
            ka: 'მეგობარი იკუმშება (მეგობრის), ფანჯარა იკუმშება და იკვეცება (ფანჯრის), ხოლო „უ“ ხმოვანი არ იკუმშება (მამულის).',
          },
        },
      },
      {
        id: 'gram-morphology',
        branch: 'morphology',
        title: {
          en: 'Morphology: Noun Cases & Verb Categories (მორფოლოგია)',
          ka: 'მორფოლოგია: ბრუნება, პირის ნიშნები, ქცევა და მწკრივები',
        },
        summary: {
          en: 'Covers noun declension classes (consonant vs vowel stems) and the Georgian verb’s core morphological engine: polypersonal prefixes, version vowels, passive/active voice, and 11 screeves.',
          ka: 'მოიცავს სახელთა ბრუნების ტიპებს, ზმნისწინებს, პირიანობას, ქცევას (საარვისო, სათავისო, სასხვისო), გვარსა და მწკრივთა სამ სერიას.',
        },
        rules: [
          {
            id: 'morph-rule-1',
            title: { en: 'Truncation vs Non-Truncation in Vowel Stems', ka: 'ხმოვანფუძიან სახელთა კვეცა (-ა/-ე vs -ო/-უ)' },
            formulaOrPattern: 'დედა / მთვარე + ის → დედის / მთვარის | წყარო / ბუ + ის → წყაროსი / ბუსი',
            explanation: {
              en: '-ა and -ე stems drop their final vowel in Genitive & Instrumental (კვეცა); -ო and -უ stems preserve it and take -ს(ი) / -თ(ი).',
              ka: '-ა და -ე ხმოვნებზე დაბოლოებული ფუძეები იკვეცება ნათესაობითსა და მოქმედებითში; -ო და -უ ფუძეები — არასოდეს.',
            },
            correctExample: 'მთის, მთით · დღის, დღით · საქართველოსი, გმირულად · რუსთაველის (საკუთარი -ი არ იკვეცება)',
            incorrectExample: 'დედასი, დღეით, წყარის, საქართველოსი → *საქართველის',
            naecTip: {
              en: 'Notice „მე“ / „შენ“ / „ის“ pronouns and proper names in -ა/-ე: გიორგი → გიორგის, შოთა → შოთას (proper names do NOT truncate!).',
              ka: 'საკუთარი ადამიანის სახელები არ იკვეცება და არ იკუმშება: შოთას (არა *შოთის), თამარის (არა *თამრის)!',
            },
          },
          {
            id: 'morph-rule-2',
            title: { en: '3rd-Person Object Prefixes ჰ- / ს- / Ø', ka: 'ზმნის ირიბი ობიექტის ნიშნები: ჰ- და ს-' },
            formulaOrPattern: 'ს- before დ, თ, ტ, ძ, ც, წ, ჯ, ჩ, ჭ | ჰ- before ბ, ფ, პ, გ, ქ, კ, ყ | Ø elsewhere',
            explanation: {
              en: 'Standard Georgian requires ს- before dentals/affricates and ჰ- before labials/velars/uvulars when marking a 3rd-person indirect object.',
              ka: 'მესამე ირიბი ობიექტური პირის გამოსახატავად დ, თ, ტ, ძ, ც, წ, ჯ, ჩ, ჭ-ს წინ იწერება ს-, ხოლო ბ, ფ, პ, გ, ქ, კ, ყ-ს წინ — ჰ-.',
            },
            correctExample: 'სთხოვა, სწერს, სცემს, ჰკითხა, ჰპირდება, ჰგავს, ჰყავს',
            incorrectExample: 'თხოვა (როცა ობიექტია: მას თხოვა ❌), ჰწერს ❌, სკითხა ❌, ყავს ❌',
            naecTip: {
              en: 'Verify whether an indirect object is present: „წერილს წერს“ (2-personal → წერს), vs „მეგობარს წერილს სწერს“ (3-personal → სწერს).',
              ka: 'განასხვავე ორპირიანი და სამპირიანი ზმნა: წერილს წერს (ს- არ უნდა), მაგრამ მას წერილს სწერს (ს- აუცილებელია).',
            },
          },
          {
            id: 'morph-rule-3',
            title: { en: 'Version Vowels (ქცევა) & Series Tense System', ka: 'ზმნის ქცევა (ა-/ი-/უ-) და 3 სერია' },
            formulaOrPattern: 'სათავისო ი- (for self) · სასხვისო უ-/ა- (for another) | I Present · II Aorist · III Perfect',
            explanation: {
              en: 'Version vowels alter beneficiary meaning: ვ-ი-შენებ (for myself) vs ვ-უ-შენებ (for him/her). Meanwhile Series III conveys evidential/unwitnessed past (დაუწერია = apparently wrote).',
              ka: 'ქცევის ხმოვანი ცვლის მოქმედების მიმართულებას: ვიკეთებ (ჩემთვის), ვუკეთებ (მას); III სერიის თურმეობითი გამოხატავს უნახავ/შედეგობრივ მოქმედებას.',
            },
            correctExample: 'დამიწერია (III სერია), დამიწერა (II სერია), ვიყიდე (სათავისო), ვუყიდე (სასხვისო)',
            incorrectExample: 'დამეწერა ნაცვლად უნდა დამიწერია (თურმეობითი)',
            naecTip: {
              en: 'Do not confuse Preverb + Version + Stem: in 1st/2nd plural subject „-თ“ goes at the end (ვწერთ, დავწერეთ).',
              ka: 'სუბიექტური მრავლობითობის ნიშანი -თ ყოველთვის ზმნის ბოლოს ერთვის: მოვედით, დაგვეხმარეთ.',
            },
          },
        ],
        quickCheck: {
          prompt: {
            en: 'Choose the sentence with completely accurate 3rd-person indirect object markers (ჰ-/ს-) and noun declension:',
            ka: 'აირჩიე წინადადება, სადაც სწორადაა გამოყენებული ჰ-/ს- პრეფიქსები და სახელთა ბრუნება:',
          },
          options: [
            { en: 'მოსწავლემ მასწავლებელს თხოვა და ჰწერს დავალებას', ka: 'მოსწავლემ მასწავლებელს თხოვა და ჰწერს დავალებას' },
            { en: 'მოსწავლემ მასწავლებელს სთხოვა და ჰკითხა დავალება', ka: 'მოსწავლემ მასწავლებელს სთხოვა და ჰკითხა დავალება' },
            { en: 'მოსწავლემ მასწავლებელს ჰთხოვა და სკითხა დავალება', ka: 'მოსწავლემ მასწავლებელს ჰთხოვა და სკითხა დავალება' },
            { en: 'მოსწავლე მასწავლებელს სთხოვა და ყავს წიგნი', ka: 'მოსწავლე მასწავლებელს სთხოვა და ყავს წიგნი' },
          ],
          correctIndex: 1,
          explanation: {
            en: '„სთხოვა“ takes ს- before „თ“, and „ჰკითხა“ takes ჰ- before „კ“, both agreeing with the dative indirect object „მასწავლებელს“.',
            ka: '„თ“-ს წინ იწერება ს- (სთხოვა), „კ“-ს წინ — ჰ- (ჰკითხა), ხოლო II სერიის გარდამავალ ზმნასთან სუბიექტი მოთხრობით ბრუნვაშია (მოსწავლემ).',
          },
        },
      },
    ],
  },

  // ===================== 5. GRAMMAR: SYNTAX, ORTHOGRAPHY & STYLISTICS =====================
  {
    id: 'lit-grammar-syntax-orthography',
    subjectId: 'literature',
    title: {
      en: 'Georgian Grammar: Syntax, Orthography & Stylistics',
      ka: 'ქართული ენის გრამატიკა: სინტაქსი, მართლწერა და სტილისტიკა',
    },
    subtitle: {
      en: 'Split-ergative case alignment, complex sentences, NAEC punctuation & editing traps',
      ka: 'სამი სერიის სინტაქსური ბმა, რთული წინადადებები, პუნქტუაცია და NAEC ტექსტის რედაქტირება',
    },
    eraOrDomain: {
      en: 'Syntax · Orthography · NAEC',
      ka: 'სინტაქსი · მართლწერა · NAEC',
    },
    readingMinutes: 18,
    overview: {
      en: 'Mastering Georgian syntax requires understanding how Subject and Object cases flip across the three verb series, how numerals govern singular nouns, and how commas separate subordinate clauses and parenthetical words. This module compiles the exact grammatical and stylistic rules tested in NAEC Text Editing.',
      ka: 'ქართული სინტაქსის გასაღები ზმნის სერიების მიხედვით სუბიექტისა და ობიექტის ბრუნვათა მონაცვლეობაა. აქ თავმოყრილია მარტივი და რთული წინადადების წესები, რიცხვში შეთანხმება, პუნქტუაცია, პლეონაზმები და NAEC-ის ტექსტის რედაქტირების ყველაზე ხშირი შეცდომები.',
    },
    keyConcepts: [
      {
        term: { en: 'Split-Ergative Case Alignment', ka: 'სუბიექტ-ობიექტის ბრუნვათა ცვლა სერიებში' },
        detail: {
          en: 'Transitive verbs shift subject/object cases: Series I (Nom + Dat), Series II (Erg + Nom), Series III (Dat + Nom inversion).',
          ka: 'გარდამავალი ზმნის სუბიექტი I სერიაში სახელობითშია, II სერიაში — მოთხრობითში, III სერიაში კი — მიცემითში (ინვერსია).',
        },
      },
      {
        term: { en: 'Number Agreement & Quantifiers', ka: 'რიცხვში შეთანხმება და მსაზღვრელ-საზღვრული' },
        detail: {
          en: 'Nouns after numbers remain singular (ხუთი წიგნი, მრავალი წელი); inanimate plural subjects take singular verbs (წიგნები მაგიდაზე დევს).',
          ka: 'რიცხვითი სახელის შემდეგ არსებითი მხოლოობითშია (სამი მეგობარი); უსულო -ებ- სუფიქსიან სუბიექტს ზმნა მხოლოობითში შეეწყობა (ფოთლები ცვივა).',
        },
      },
      {
        term: { en: 'Punctuation, Paronyms & Pleonasms', ka: 'პუნქტუაცია, პარონიმები და ტავტოლოგია' },
        detail: {
          en: 'Recognize redundant phrases (პირველი პიონერი, უკან დაბრუნდა), confused word pairs (ცნება/მცნება, აღქმა/აღთქმა), and comma placement around ჩართული/თანდებული clauses.',
          ka: 'NAEC-ში მოწმდება კავშირების (რომ, რათა, თუმცა, მაგრამ) მძიმეები, ჩართული სიტყვები, პარონიმები და ზედმეტი პლეონაზმები.',
        },
      },
    ],
    deepNotes: [
      {
        heading: {
          en: 'Top 10 NAEC Text-Editing Error Categories',
          ka: 'NAEC-ის ტექსტის რედაქტირების 10 უმთავრესი შეცდომა',
        },
        body: {
          en: 'Always scan every edited paragraph in 4 passes: (1) Spelling & ჰ-/ს- prefixes; (2) Noun case agreement & singular/plural rules; (3) Commas around subordinate conjunctions (რომ, რათა, რომელიც), participles, and ჩართული; (4) Stylistic errors (pleonasms, calques like „ადგილი აქვს“, „საუბარი მიდის“).',
          ka: 'ტექსტის რედაქტირებისას შეამოწმე ოთხი შრე: 1) ასო-ბგერების მართლწერა და ჰ-/ს-; 2) ზმნა-სუბიექტის ბრუნვა და რიცხვში შეთანხმება; 3) მძიმეები „რომ“, „მაგრამ“, „რადგან“, „რომელიც“ და ჩართულებთან; 4) სტილისტური ხარვეზები (კალკები და პლეონაზმები).',
        },
        highlight: 'სწორია: „გაიმართა“ (არა „ადგილი ჰქონდა“), „მიმდინარეობს“ (არა „მიდის“)',
      },
      {
        heading: {
          en: 'High-Yield Paronyms (პარონიმები)',
          ka: 'ხშირად აღრეული სიტყვები (პარონიმები)',
        },
        body: {
          en: 'ცნება (concept) vs მცნება (commandment); აღქმა (perception) vs აღთქმა (vow/testament); კამპანია (campaign) vs კომპანია (company); დროული (timely) vs დროებითი (temporary); ნოვაცია vs ინოვაცია; ფორმალური vs ფორმული.',
          ka: 'ცნება (მეცნიერული ტერმინი) ≠ მცნება (რელიგიურ-ზნეობრივი წესი); აღქმა (შეგრძნება) ≠ აღთქმა (დაპირება); დროული (თავის დროზე) ≠ დროებითი (ხანმოკლე).',
        },
      },
    ],
    naecFocus: {
      en: 'Text Editing alone represents up to 16 points on the NAEC Georgian Language & Literature exam. Drilling case shifts, animate/inanimate plural verbs, comma rules, and stylistic calques reliably unlocks nearly every editing point.',
      ka: 'NAEC-ის ქართული ენის გამოცდაზე ტექსტის რედაქტირება 16-ქულიანი დავალებაა. სინტაქსური ბმის, უსულო სუბიექტის რიცხვში შეთანხმების, მძიმეებისა და სტილისტური კალკების ცოდნა მაქსიმალური ქულის გარანტიაა.',
    },
    grammarSections: [
      {
        id: 'gram-syntax',
        branch: 'syntax',
        title: {
          en: 'Syntax: Case Alignment & Agreement (სინტაქსი)',
          ka: 'სინტაქსი: სერიების ბრუნვათა მონაცვლეობა და რიცხვში შეთანხმება',
        },
        summary: {
          en: 'Explains how Georgian sentences align Subject and Direct Object across the three verb series and govern plural agreement.',
          ka: 'განმარტავს სუბიექტ-ობიექტის ბრუნვების ცვლას I, II და III სერიებში, ასევე მსაზღვრელ-საზღვრულისა და სუბიექტ-ზმნის შეთანხმების წესებს.',
        },
        rules: [
          {
            id: 'syn-rule-1',
            title: { en: 'Three-Series Case Flip for Transitive Verbs', ka: 'სუბიექტისა და პირდაპირი ობიექტის ბრუნვები 3 სერიაში' },
            formulaOrPattern: 'I: S(Nom) + O(Dat) | II: S(Erg) + O(Nom) | III: S(Dat) + O(Nom)',
            explanation: {
              en: 'Never keep the subject in Nominative with an Aorist transitive verb (Series II takes Ergative -მა/-მ), and use Dative for Series III (Perfect).',
              ka: 'გარდამავალ ზმნასთან სუბიექტი I სერიაში სახელობითშია, II-ში (წყვეტილი) — მოთხრობითში (-მა/-მ), ხოლო III-ში (თურმეობითი) — მიცემითში (-ს).',
            },
            correctExample: 'I: მოსწავლე წერს თემას · II: მოსწავლემ დაწერა თემა · III: მოსწავლეს დაუწერია თემა',
            incorrectExample: 'მოსწავლე დაწერა თემა ❌ · მოსწავლემ დაუწერია თემა ❌',
            naecTip: {
              en: 'Note that intransitive verbs (მიდის, მოვიდა, გაიზარდა) keep their Subject in Nominative in ALL three series.',
              ka: 'გარდაუვალ ზმნებთან (მოვიდა, გაფრინდა, დაჯდა) სუბიექტი სამივე სერიაში სახელობითში რჩება!',
            },
          },
          {
            id: 'syn-rule-2',
            title: { en: 'Animate vs. Inanimate Plural Verb Agreement', ka: 'სუბიექტისა და ზმნის რიცხვში შეთანხმება' },
            formulaOrPattern: 'Animate -ებ- + Plural Verb | Inanimate -ებ- + Singular Verb | Numeral + Singular Noun',
            explanation: {
              en: 'Animate plural subjects take plural verbs; inanimate plural subjects take singular verbs; nouns modified by numerals >1 or "ბევრი/მრავალი" stay singular.',
              ka: 'სულიერი მრავლობითი სუბიექტი ზმნას მრავლობითში ითხოვს, უსულო — მხოლოობითში. „ბევრი“, „მრავალი“, „სამი“ მსაზღვრელების შემდეგ სახელი მხოლოობითშია.',
            },
            correctExample: 'სტუდენტები კითხულობენ · წიგნები თაროზე აწყვია · ხუთი ახალი პროექტი',
            incorrectExample: 'წიგნები თაროზე აწყვიან ❌ · ხუთი ახალი პროექტები ❌ · მრავალი წლები ❌',
            naecTip: {
              en: 'Exception: Personified inanimate nouns in poetry may take plural verbs, while in prose/NAEC editing inanimate subjects always take singular verbs.',
              ka: 'NAEC-ის აკადემიურ ტექსტში უსულო სუბიექტი („სახლები დგას“, „საკითხები განიხილება“) აუცილებლად მხოლოობითში ითხოვს ზმნას.',
            },
          },
        ],
        quickCheck: {
          prompt: {
            en: 'Which sentence obeys both number agreement and Series II case alignment?',
            ka: 'რომელ წინადადებაშია დაცული სინტაქსური შეთანხმება?',
          },
          options: [
            { en: 'მოსწავლეებმა მრავალი წიგნები წაიკითხეს', ka: 'მოსწავლეებმა მრავალი წიგნები წაიკითხეს' },
            { en: 'მოსწავლეებმა მრავალი წიგნი წაიკითხეს; ახალი ტომები უკვე მაგიდაზე დევს', ka: 'მოსწავლეებმა მრავალი წიგნი წაიკითხეს; ახალი ტომები უკვე მაგიდაზე დევს' },
            { en: 'მოსწავლეები მრავალი წიგნი წაიკითხეს; ახალი ტომები მაგიდაზე დევენ', ka: 'მოსწავლეები მრავალი წიგნი წაიკითხეს; ახალი ტომები მაგიდაზე დევენ' },
            { en: 'მოსწავლეს მრავალი წიგნები წაუკითხავთ', ka: 'მოსწავლეს მრავალი წიგნები წაუკითხავთ' },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Ergative „მოსწავლეებმა“ pairs with plural „წაიკითხეს“, „მრავალი წიგნი“ stays singular, and inanimate plural „ტომები“ takes singular verb „დევს“.',
            ka: '„მოსწავლეებმა“ (მოთხრობითი, სულიერი) ითხოვს „წაიკითხეს“, „მრავალი წიგნი“ მხოლოობითშია, უსულო „ტომები“ კი ზმნას მხოლოობითში ითხოვს („დევს“).',
          },
        },
      },
      {
        id: 'gram-orthography',
        branch: 'orthography',
        title: {
          en: 'Orthography, Punctuation & Stylistics (მართლწერა და სტილი)',
          ka: 'მართლწერა, პუნქტუაცია, პლეონაზმები და სტილისტიკა',
        },
        summary: {
          en: 'Targeted drills on comma placement, parenthetical expressions, Russian/English calques, and redundant phrasing (pleonasms) in formal Georgian writing.',
          ka: 'პრაქტიკული წესები მძიმეების დასმაზე, ჩართულ სიტყვებზე, კალკებისა და პლეონაზმების თავიდან აცილებაზე.',
        },
        rules: [
          {
            id: 'orth-rule-1',
            title: { en: 'Punctuation: Subordinate Conjunctions & Parentheticals', ka: 'პუნქტუაცია: კავშირები და ჩართული სიტყვები' },
            formulaOrPattern: 'Clause 1, რომ / მაგრამ / თუმცა / რადგან / რათა Clause 2 | , რა თქმა უნდა, / , ჩემი აზრით,',
            explanation: {
              en: 'Always place a comma before subordinating/adversative conjunctions („რომ“, „მაგრამ“, „თუმცა“, „რათა“, „რადგან“) and surround parenthetical words („სამწუხაროდ“, „პირველ რიგში“, „ცხადია“) with commas.',
              ka: 'მძიმე იწერება „რომ“, „მაგრამ“, „თუმცა“, „რათა“, „რადგან“, „რომელიც“ კავშირების წინ, ხოლო ჩართული სიტყვები („სამწუხაროდ“, „უეჭველად“, „როგორც ჩანს“) ორივე მხრიდან გამოიყოფა მძიმით.',
            },
            correctExample: 'მან იცოდა, რომ გამოცდა რთული იქნებოდა, თუმცა, რა თქმა უნდა, მზად იყო.',
            incorrectExample: 'მან იცოდა რომ გამოცდა რთული იქნებოდა თუმცა რა თქმა უნდა მზად იყო.',
            naecTip: {
              en: 'Never separate Subject and Verb with a stray comma, even if the subject phrase is long!',
              ka: 'არასდროს დასვა მძიმე ქვემდებარესა და შემასმენელს შორის!',
            },
          },
          {
            id: 'orth-rule-2',
            title: { en: 'Eliminating Pleonasms, Tautology & Calques', ka: 'პლეონაზმებისა და უცხოური კალკების გასწორება' },
            formulaOrPattern: 'Avoid double meaning ("უკან დაბრუნდა", "თავისი ავტობიოგრაფია") & foreign calques',
            explanation: {
              en: 'Cut redundant modifiers whose meaning is already inside the main word, and replace translated calques with authentic Georgian verbs.',
              ka: 'პლეონაზმია ერთი და იმავე აზრის გამეორება („პირველადი საწყისი“, „შუალედური პაუზა“, „უკან დაბრუნდა“). კალკებია „ადგილი აქვს“, „საუბარი მიდის“.',
            },
            correctExample: 'დაბრუნდა · ავტობიოგრაფია · უფასო · პროექტი განხორციელდა (ან გაიმართა)',
            incorrectExample: 'უკან დაბრუნდა · საკუთარი ავტობიოგრაფია · უფასო ფასად · პროექტს ადგილი ჰქონდა',
            naecTip: {
              en: 'Watch „აღნიშნული“ vs „ხსენებული“, „ერთმანეთი“ (not *ერთმანეთს), and „რამდენიმე“ (not *რამოდენიმე).',
              ka: 'დაიმახსოვრე სწორი ფორმები: რამდენიმე (არა *რამოდენიმე), სხვადასხვა (არა *სხვადასხვანაირი ყოველთვის), თითქოს (არა *თითქოსდა).',
            },
          },
        ],
        quickCheck: {
          prompt: {
            en: 'Which sentence is completely free of pleonasms, calques, and spelling errors?',
            ka: 'რომელი წინადადებაა გამართული სტილისტურად და ორთოგრაფიულად?',
          },
          options: [
            { en: 'ღონისძიებას ადგილი ჰქონდა გუშინ და რამოდენიმე სტუმარი უკან დაბრუნდა.', ka: 'ღონისძიებას ადგილი ჰქონდა გუშინ და რამოდენიმე სტუმარი უკან დაბრუნდა.' },
            { en: 'ღონისძიება გუშინ გაიმართა და რამდენიმე სტუმარი შინ დაბრუნდა.', ka: 'ღონისძიება გუშინ გაიმართა და რამდენიმე სტუმარი შინ დაბრუნდა.' },
            { en: 'საუბარი მიდის იმაზედ, რომ ავტორმა თავისი საკუთარი ავტობიოგრაფია დაწერა.', ka: 'საუბარი მიდის იმაზედ, რომ ავტორმა თავისი საკუთარი ავტობიოგრაფია დაწერა.' },
            { en: 'ღონისძიება ჩატარდა გუშინ, თუმცა უამრავი ხალხები მოვიდნენ.', ka: 'ღონისძიება ჩატარდა გუშინ, თუმცა უამრავი ხალხები მოვიდნენ.' },
          ],
          correctIndex: 1,
          explanation: {
            en: '„გაიმართა“ replaces the calque „ადგილი ჰქონდა“, „რამდენიმე“ is standard orthography, and „შინ დაბრუნდა“ avoids the pleonasm „უკან დაბრუნდა“.',
            ka: '„გაიმართა“ ცვლის კალკს „ადგილი ჰქონდა“, „რამდენიმე“ სწორი ფორმაა („რამოდენიმე“ შეცდომაა), ხოლო „დაბრუნდა“ არ საჭიროებს ზედმეტ „უკან“-ს.',
          },
        },
      },
    ],
  },
];
