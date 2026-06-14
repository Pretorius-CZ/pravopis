'use strict'

// ── Dictionary ──────────────────────────────────────────────────────────────
// Markers: {i} {í} {y} {ý} → correct answer embedded; surrounding text is literal.
// Short vowels: choices I / Y   Long vowels: choices Í / Ý

const DICTIONARY = {
  b: [
    { text: "Petrova rodina b{y}dlí v rodinném domě u lesa." },
    { text: "Kde b{y}dlíš? Hledám tě celé odpoledne." },
    { text: "Stará paní b{y}dlela sama v malém domečku." },
    { text: "B{y}dlení ve městě je dražší než na vesnici." },
    { text: "Táta koupil nový b{y}t ve třetím patře." },
    { text: "B{y}tový dům postavili na konci ulice." },
    { text: "Starý náb{y}tek jsme odvezli do sběrného dvora." },
    { text: "Selka každé ráno dojila dob{y}tek na statku." },
    { text: "Na statku choval hospodář dob{y}tek a drůbež." },
    { text: "Náb{y}tek v obývacím pokoji je tmavě hnědý." },
    { text: "Úb{y}tek žáků ve škole je z roku na rok větší." },
    { text: "Příb{y}tek hajného stál hluboko v lese." },
    { text: "Ob{y}vatelé vesnice přišli na obecní schůzi." },
    { text: "Ob{y}vatelstvo města se bouřilo proti novým zákonům." },
    { text: "Kob{y}la se spokojeně pásla na zelené louce." },
    { text: "Jezdec opatrně osedlal svou kob{y}lu a vyrazil." },
    { text: "Babička sbírala léčivé b{y}liny na mýtině." },
    { text: "B{y}linný čaj z heřmánku pomáhá při bolesti břicha." },
    { text: "B{y}linář připravil čaj z heřmánku a mátě." },
    { text: "Tomáš je b{y}strý žák a rychle se učí." },
    { text: "B{y}strý chlapec vyřešil hádanku jako první." },
    { text: "Podél potoka teče horská b{y}střina přes kameny." },
    { text: "Rodina jela na výlet do B{y}střice nad Pernštejnem." },
    { text: "Tatínek b{y}vá v práci do šesti hodin večer." },
    { text: "Dříve b{y}vávaly zimy mnohem sněžnější." },
    { text: "Petr b{y}l nejlepší žák ve třídě." },
    { text: "Dívky b{y}ly unavené po dlouhém sportovním dni." },
    { text: "Chlapci b{y}li přátelé od první třídy." },
    { text: "B{y}s mi mohl pomoci s domácím úkolem?" },
    { text: "B{y}t s výhledem na řeku stál tři miliony korun." },
    { text: "Pan Novák b{y}val ve svém mládí výborný sportovec." },
    { text: "Ob{y}vatel vesnice viděl v noci záři na obloze." },
    { text: "Na kob{y}le jezdil každý večer na projížďku." },
    { text: "B{y}linka z babiččiny zahrady léčí lépe než pilulka." },
    { text: "B{y}liny se suší a skladují na tmavém a suchém místě." },
    { text: "Jak b{y}lo možné, že nikdo nic neviděl?" },
    { text: "Chlapec b{i}l soupeře pěstí do ramene." },
    { text: "Pes b{i}l ocasem o podlahu z radosti." },
    { text: "B{í}lá barva dodává místnosti pocit prostoru." },
    { text: "Tatínek b{í}lil plot na zahradě celé dopoledne." },
    { text: "Na snídani je zdravé sníst dva b{í}lky z vajíček." },
    { text: "Na dort stačí použít jen b{í}lky, ne celá vejce." },
    { text: "Chlapec jezdil do školy každý den na b{i}cyklu." },
    { text: "B{i}cykl mi ukradli, musel jsem jít pěšky." },
    { text: "B{i}tva u Mostu proběhla ve středověku." },
    { text: "Vojáci vstoupili do b{i}tvy statečně." },
    { text: "V hodině b{i}ologie jsme pitvali žábu." },
    { text: "B{i}ologie zkoumá živé organismy a jejich vývoj." },
    { text: "Pan učitel nám četl ukázku z B{i}ble." },
    { text: "V b{i}stru u nádraží jsme si dali kávu a croissant." },
    { text: "Rodina žila ve velké b{í}dě a neměla na jídlo." },
    { text: "B{í}dný člověk prosil kolemjdoucí o pomoc." },
    { text: "Na safari jsme viděli b{i}zona a mnohá jiná zvířata." },
    { text: "Jezdec b{i}čoval koně, aby jel rychleji." },
    { text: "B{í}lý sníh pokryl celou zahradu přes noc." },
    { text: "Dívka b{í}lila stěny pokoje celý den." },
    { text: "Dívky b{y}ly nadšené z výletu do ZOO." },
    { text: "Kuchař udělal dort jen z b{í}lků, bez žloutků." },
    { text: "B{i}cykl jsme opravili za hodinu v dílně." },
    { text: "Na večeři nám táta ugriloval šťavnatý b{i}ftek se salátem." },
    { text: "Po skvělém výkonu diváci volali b{i}s a herci se vrátili na pódium." },
    { text: "Ve starém b{i}ografu na náměstí promítali filmy za pár korun." },
    { text: "Na hřišti vznikla b{i}tka a přiběhl dozorující učitel." },
    { text: "Jezdec švihal koně b{i}čem přes záda, aby přidal do kroku." },
  ],

  f: [
    { text: "Hodina f{y}ziky je pro Martina nejzábavnější." },
    { text: "F{y}zikální experiment jsme provedli v laboratoři." },
    { text: "F{y}zický trénink je důležitý pro zdraví každého." },
    { text: "F{y}zický test zvládli všichni žáci bez problémů." },
    { text: "Studenti f{y}ziky řeší složité rovnice každý den." },
    { text: "F{y}ziologie zkoumá funkce živého organismu." },
    { text: "F{y}zioterapeut pomáhá pacientům s rehabilitací." },
    { text: "F{y}zioterapeut doporučil cvičení na posilování zad." },
    { text: "Výsledky f{y}zikálního měření byly překvapivé." },
    { text: "F{y}zikální chemie kombinuje dva vědecké obory." },
    { text: "Pan učitel f{y}ziky připravil zajímavý pokus pro třídu." },
    { text: "F{y}zická zdatnost závisí na pravidelném cvičení." },
    { text: "V hodině f{y}ziky jsme měřili rychlost zvuku." },
    { text: "F{y}zikální výzkum na univerzitě trvá celé roky." },
    { text: "Pokrok v oblasti f{y}ziky se zrychluje každým rokem." },
    { text: "F{y}ziolog studoval pohyb svalů ve sportovci." },
    { text: "F{y}zické zdraví a duševní pohoda spolu úzce souvisejí." },
    { text: "F{y}zioterapie pomáhá po úrazech kloubů." },
    { text: "Nový f{i}lm byl plný akce a dobrodružství." },
    { text: "F{i}lmové hvězdy přijely na slavnostní premiéru." },
    { text: "V f{i}ltru kavovaru bylo potřeba vyměnit náplň." },
    { text: "F{i}ltr v akváriu čistí vodu pro rybičky." },
    { text: "Naše f{i}rma sídlí v moderní budově na okraji města." },
    { text: "F{i}remní auto stálo zaparkované před hlavním vstupem." },
    { text: "F{i}nský lyžař zvítězil v závodu na dvacet kilometrů." },
    { text: "F{i}nsko je kraj jezer a lesů na severu Evropy." },
    { text: "F{i}nanční situace rodiny se postupně zlepšovala." },
    { text: "F{i}nancování projektu schválila rada města." },
    { text: "Na ovocném trhu prodávali čerstvé f{í}ky z Řecka." },
    { text: "F{í}k je středomořský strom se sladkými plody." },
    { text: "Fotbalista zahrál perfektní f{i}ntu a obešel obránce." },
    { text: "F{i}kce a realita se v knize navzájem prolínají." },
    { text: "F{i}xka přestala psát, musel jsem vzít pero." },
    { text: "Ve školní třídě je tabule a f{i}xky různých barev." },
    { text: "F{i}lmování v přírodě je náročné na techniku." },
    { text: "Přednáška z f{i}lologie trvala dvě hodiny." },
    { text: "F{i}gura tanečnice byla ladná a elegantní." },
    { text: "Čerstvý f{í}k chutná lépe než sušený." },
    { text: "F{i}nančník sledoval pohyby na burze každou hodinu." },
    { text: "F{i}ltry do auta jsou k dostání v každém autoservisu." },
    { text: "Do f{i}nancí se musí pustit odborník, ne laik." },
    { text: "F{i}lmový festival se koná každý rok v létě." },
    { text: "F{i}ltrace vody je důležitá v oblastech se znečištěním." },
    { text: "F{i}lm jsme si pustili na projektoru ve školní třídě." },
    { text: "F{i}rma dosáhla svých cílů díky tvrdé práci celého týmu." },
    { text: "V hodině f{y}ziky nám ukázali, jak f{i}ltrem propustit světlo." },
    { text: "F{y}zický trénink ve f{i}nském stylu je velmi intenzivní." },
    { text: "F{y}ziologie člověka je složitější než f{i}ziologie hmyzu." },
    { text: "F{i}lmová f{i}rma vyráběla snímky celé desetiletí." },
    { text: "F{y}zikální veličiny jsme měřili ve f{i}zikální laboratoři." },
  ],

  l: [
    { text: "Petr si koupil nové l{y}že na zimní sezónu." },
    { text: "L{y}žaři sjížděli z vrcholu hory jeden za druhým." },
    { text: "L{y}žovat v Alpách je velkým zážitkem." },
    { text: "L{y}žařský kurz pro začátečníky začíná v pondělí." },
    { text: "Na sjezdovce bylo mnoho l{y}žařů a snowboardistů." },
    { text: "Tatínek je l{y}sý a holí si hlavu každý den." },
    { text: "Starý pán byl úplně l{y}sý bez jediného vlasu." },
    { text: "Stres může způsobit l{y}sání u mladých lidí." },
    { text: "Na temeni hlavy měl velkou l{y}sinu." },
    { text: "Z l{ý}ka starých lip se pletly košíky a sandály." },
    { text: "L{ý}kové vlákno je silné a odolné." },
    { text: "Po dlouhé túře ho bolelo l{ý}tko z přetížení." },
    { text: "Sportovci si masírují l{ý}tka po náročném tréninku." },
    { text: "L{ý}tko je sval umístěný na zadní straně dolní nohy." },
    { text: "L{y}žaři musejí chránit zejména kolena a l{ý}tka." },
    { text: "L{y}žařský areál nabízí sjezdovky pro všechny úrovně." },
    { text: "L{y}sý pán si koupil módní čepici přes l{y}sinu." },
    { text: "Z l{ý}ka jsme ve škole pletli dekorativní výrobky." },
    { text: "L{y}žař sjel do cíle s novým rekordním časem." },
    { text: "L{ý}tkový sval se snadno natáhne při chůzi do kopce." },
    { text: "Po maratonu ho bolela l{ý}tka celý týden." },
    { text: "Dívka se l{í}bí Petrovi od první třídy." },
    { text: "Kočka l{í}zala mléko z misky na podlaze." },
    { text: "L{í}ný žák nepsal domácí úkoly celý týden." },
    { text: "L{í}ná mysl snadno zapomíná naučené věci." },
    { text: "Babičce se l{í}bil nový sveter, který jí přinesla vnučka." },
    { text: "Holka l{i}tovala, že nepřišla na narozeninovou oslavu." },
    { text: "Na podzim l{i}stí padá a barví se do červena a žluta." },
    { text: "L{i}stí v lese šustilo pod nohama turistů." },
    { text: "L{i}ška chytrá přelstila starého lva v bajce." },
    { text: "L{i}ška zrzavá vybíhala z lesa na louku." },
    { text: "Pod l{í}pou sedávala babička a vyprávěla pohádky." },
    { text: "L{í}pa kvete v červnu a celé okolí voní." },
    { text: "Maminka l{í}bala dítě na čelo před spaním." },
    { text: "Petr l{í}čil příběh svého dobrodružství velmi barvitě." },
    { text: "Malíř l{í}čil obraz celý den bez přestávky." },
    { text: "L{í}ný člověk odkládá práci na poslední chvíli." },
    { text: "L{i}stí na stromech začalo žloutnout začátkem října." },
    { text: "L{í}pa je národní strom České republiky." },
    { text: "Holčička l{í}zala zmrzlinu na procházce v parku." },
    { text: "Pes l{í}zal svému pánovi ruku s radostí." },
    { text: "L{i}stoval v knize a hledal správnou stránku." },
    { text: "L{i}šce se podařilo ukrást vejce přímo ze slepičárny." },
    { text: "Na l{ý}kovém provázku visely sušené houby z lesa." },
    { text: "Holka l{i}tovala, že zůstala doma místo na výletě." },
    { text: "L{í}ný Honza z pohádky nakonec princeznu přece získal." },
    { text: "Na l{i}stě nákupu bylo deset různých položek." },
    { text: "L{i}ška ukradla slepici z kurníku a utekla do lesa." },
    { text: "Červená l{i}ška běhala po lese a hledala potravu." },
    { text: "Závodní l{y}žař dokončil slalom s novým rekordním časem." },
    { text: "L{y}žování v horách je skvělý zimní sport pro celou rodinu." },
    { text: "V hodinách l{i}teratury čteme básně, pohádky i příběhy." },
    { text: "L{i}ft v obchodním domě jezdil pomalu a nepříjemně skřípal." },
    { text: "Maminka koupila nový l{i}kér z borůvek jako dárek pro hosty." },
  ],

  m: [
    { text: "M{y} se o to postaráme, nebojte se." },
    { text: "Ráno si každý musí um{ý}t ruce před jídlem." },
    { text: "Maminka um{ý}vala nádobí v kuchyni po obědě." },
    { text: "Um{y}vadlo v koupelně je nové a moderní." },
    { text: "Tatínek si m{y}l auto v myčce každou sobotu." },
    { text: "Koupili jsme nové m{y}dlo s vůní levandule." },
    { text: "M{y}dlový roztok lze použít na foukání bublin." },
    { text: "M{y}š schovávala zásoby sýra pod podlahou." },
    { text: "Malá m{y}š prchla před kočkou do díry ve zdi." },
    { text: "M{y}šák hlodal sýr v koutě spíže celou noc." },
    { text: "Dobrá m{y}šlenka může změnit celý výsledek projektu." },
    { text: "Pěkná m{y}šlenka ho napadla uprostřed noci." },
    { text: "M{y}slel jsem na tebe celou cestu domů." },
    { text: "Co si m{y}slíš o tomto nápadu?" },
    { text: "Petr přem{y}šlel nad úkolem celý večer." },
    { text: "M{y}val je malý noční predátor s charakteristickou maskou." },
    { text: "M{y}val si u potoka myje potravu před jedením." },
    { text: "M{y}to na dálnici se platí za každý úsek zvlášť." },
    { text: "M{y}tus o Achilleovi patří k nejznámějším řeckým příběhům." },
    { text: "Starý m{y}tus říkal, že v jezeře žije drak." },
    { text: "M{y}t se každý den je základem osobní hygieny." },
    { text: "Um{ý}t okna je práce na celé dopoledne." },
    { text: "Babička si m{y}je ruce vždy před vařením." },
    { text: "Zeleninu jsme um{y}li pod tekoucí vodou." },
    { text: "Přem{y}sl na chvíli a pak klidně odpověz." },
    { text: "Přem{y}šlivost je dobrá vlastnost při řešení problémů." },
    { text: "Tomáš m{i}luje fotbal a hraje ho každý den." },
    { text: "M{i}luji čokoládovou zmrzlinu se šlehačkou." },
    { text: "M{i}lá maminka nám upekla buchty k narozeninám." },
    { text: "Sestřička je m{i}lá a vždy pomáhá ostatním." },
    { text: "M{i}strovství světa ve fotbale sledovalo miliony diváků." },
    { text: "Fotbalový m{i}str získal pohár po dramatickém finále." },
    { text: "Na m{í}stě nehody zasahovali hasiči a záchranáři." },
    { text: "Najdi si m{í}sto a posaď se, prosím." },
    { text: "M{í}rný vítr osvěžil chodce na horkém náměstí." },
    { text: "Do m{í}sy dala maminka salát z čerstvé zeleniny." },
    { text: "M{í}sa s ovocem stojí na kuchyňském stole." },
    { text: "Petr kopl do m{í}če a dal gól." },
    { text: "M{í}č letěl přes celé hřiště na druhou stranu." },
    { text: "Za m{i}nutu bude hodina, pospěš si!" },
    { text: "V m{í}stnosti bylo horko a nikdo neměl okno otevřené." },
    { text: "Celá m{í}stnost se smála vtipnému příběhu učitele." },
    { text: "M{i}nerální voda je populární v celé republice." },
    { text: "M{i}nerály jsou důležitou složkou lidské stravy." },
    { text: "Do m{i}krofonu mluvil tiše, ale přesto ho všichni slyšeli." },
    { text: "M{i}nisterstvo školství vydalo nové učebnice." },
    { text: "M{i}nulost nelze změnit, ale budoucnost ano." },
    { text: "M{i}nce ze zlata a stříbra jsou cenné sběratelské předměty." },
    { text: "M{y}š probíhala m{í}stností a maminka se vyděsila." },
    { text: "M{y}slim, že m{i}str v té soutěži vyhraje." },
    { text: "Um{ý}t m{í}su od polévky zabere jen chvíli." },
  ],

  p: [
    { text: "V p{y}tli bylo brambor na celou zimu." },
    { text: "Babička přinesla p{y}tlík cukru z obchodu." },
    { text: "Alena byla p{y}šná na svůj výborný výsledek testu." },
    { text: "Nesmíš být p{y}šný, to přináší zkázu." },
    { text: "P{ý}cha mu nedovolila přiznat chybu." },
    { text: "Chlapec p{y}kal za svou chybu celý týden." },
    { text: "Musíme p{y}kat za to, co jsme provedli." },
    { text: "Na jaře létá hodně p{y}lu ve vzduchu." },
    { text: "P{y}l způsobuje alergické reakce u citlivých lidí." },
    { text: "P{y}lový výboj byl letos rekordně silný." },
    { text: "Na zahrádce rostl p{ý}r a bylo těžké ho vyplít." },
    { text: "Zahradník bojoval s p{ý}rem celé léto bez úspěchu." },
    { text: "P{y}tlák byl přistižen v lese myslivcem." },
    { text: "P{y}tlačení zvěře je přísně zakázáno zákonem." },
    { text: "P{ý}chavka je houba, která vypadá jako bílá koule." },
    { text: "Byl p{y}šný jako páv na svůj nový výkon." },
    { text: "P{ý}cha předchází pád, říká staré přísloví." },
    { text: "Alergik nosil masku kvůli p{y}lu v době kvetení." },
    { text: "Na pláži bylo plno p{í}sku a kamínků." },
    { text: "P{í}sek v přesýpacích hodinách měří čas." },
    { text: "Na p{í}semný test jsme se připravovali celý týden." },
    { text: "P{í}smo Cyrila a Metoděje se nazývá hlaholice." },
    { text: "P{í}smeno A je první v české abecedě." },
    { text: "Karel p{i}l čaj každý den ráno po probuzení." },
    { text: "P{i}li jsme ovocnou šťávu celé odpoledne." },
    { text: "P{i}lný žák se vždy připravuje na hodinu." },
    { text: "P{i}lnost a vytrvalost vedou k úspěchu." },
    { text: "P{i}lot letadla má velkou zodpovědnost za pasažéry." },
    { text: "Na tváři měla roztomilé p{i}hy od slunce." },
    { text: "P{i}ha na nose patří k letní sezóně." },
    { text: "V létě jezdíme na p{i}knik k řece s celou rodinou." },
    { text: "P{i}knikový koš byl plný dobrot od maminky." },
    { text: "P{i}rát hledal poklad na pustém ostrově." },
    { text: "P{í}le a trpělivost jsou klíčem k úspěchu." },
    { text: "P{i}lka na nehty patří do každého kosmetického setu." },
    { text: "P{í}seň o lásce zpívala do mikrofonu dojemně." },
    { text: "Sbor zpíval českou p{í}seň na závěr koncertu." },
    { text: "P{i}stolí z muzea pochází z osmnáctého století." },
    { text: "P{í}sniček jsem se naučil přes léto spoustu." },
    { text: "P{i}lně cvičil klavír každý den po škole." },
    { text: "V p{y}tlíku bylo pár bonbónů a zbytky svačiny." },
    { text: "P{y}šné vystupování není oblíbené u ostatních." },
    { text: "P{i}lný žák napsal p{í}semnou práci bez chyb." },
    { text: "P{y}tlík s p{í}skem sloužil jako závaží na nástěnce." },
    { text: "Karel byl p{y}šný, protože jeho p{í}seň se líbila všem." },
    { text: "P{i}lné dítě nakonec dostane odměnu za svou snahu." },
    { text: "Na p{i}kniku jsme hráli různé venkovní hry." },
    { text: "Dívka s p{i}hami vypadala roztomile v letních šatech." },
    { text: "P{y}lová sezona trápila alergiky celé jaro." },
    { text: "P{i}ráti prý schovávali poklady na odlehlých ostrovech." },
    { text: "P{y}tlák byl potrestán za nezákonný lov zvěře." },
  ],

  s: [
    { text: "S{y}n přinesl domů vysvědčení s jedničkami." },
    { text: "Maminka chválila svého s{y}na za výborné výsledky." },
    { text: "S{y}novec přijel na prázdniny z Bratislavy." },
    { text: "Petr je s{y}n starého kováře z vedlejší vesnice." },
    { text: "Tatínek a jeho s{y}n šli spolu na rybaření." },
    { text: "Koupili v obchodě kilo tvrdého s{ý}ra na pizzu." },
    { text: "S{ý}r uzený na buku chutná výborně se chlebem." },
    { text: "S{ý}rový koláč upekla maminka na svátek." },
    { text: "S{y}rové mléko se musí pasterizovat před prodejem." },
    { text: "S{y}rová cibule je výrazná chuť, ale zdravá." },
    { text: "S{ý}kora koňadra hnízdí v dutinách stromů." },
    { text: "Na zahradě jsme viděli celou rodinu s{ý}kor u krmítka." },
    { text: "S{y}sel si ukládal zásoby pod zemí na zimu." },
    { text: "Na louce pobíhali různí drobní hlodavci včetně s{y}slů." },
    { text: "Po vydatném obědě byl každý s{y}tý a spokojený." },
    { text: "Jsou jídla, po nichž nejsi nikdy s{y}tý." },
    { text: "Děti byly přes{y}cené sladkostmi po narozeninové oslavě." },
    { text: "Hada jsem slyšel s{y}čet v trávě u cesty." },
    { text: "Had s{y}čel výstražně a stočil se do kruhu." },
    { text: "S{y}kot hada nás vyděsil a zastavili jsme se." },
    { text: "S{ý}ček je malá sova, která loví v noci." },
    { text: "V lese jsem slyšel huhňat s{ý}čka za svítání." },
    { text: "S{y}chravý podzimní den nás hnal domů brzy." },
    { text: "S{y}chravé počasí v listopadu vybízí k pobytu doma." },
    { text: "S{í}la svalu závisí na pravidelném tréninku." },
    { text: "S{i}lnice z vesnice do města je úzká a klikatá." },
    { text: "S{i}lniční práce způsobily zdržení na dálnici." },
    { text: "S{í}ň zámku byla vyzdobena starými obrazy." },
    { text: "Vstupní s{í}ň muzea je prostorná a světlá." },
    { text: "S{í}to na prosévání mouky viselo v kuchyni." },
    { text: "Proseli mouku přes s{í}to, aby z ní vyndali nečistoty." },
    { text: "Chlapec přidal do čaje s{i}rup z borůvek." },
    { text: "S{i}rup s medem pomáhá při kašli a bolení v krku." },
    { text: "S{i}rotek z pohádky nakonec našel novou rodinu." },
    { text: "Válka způsobila, že mnoho dětí zůstalo s{i}rotky." },
    { text: "Nové s{í}dliště bylo postaveno na místě starého lomu." },
    { text: "Záchranný s{i}gnál vyslali k pobřeží pomocí světlice." },
    { text: "S{i}tuace ve třídě se uklidnila po příchodu učitele." },
    { text: "Vzal s{i} na cestu batoh plný jídla." },
    { text: "Koupil s{i} novou knížku v antikvariátu." },
    { text: "Petr s{i} myslel, že to zvládne sám." },
    { text: "S{í}la přírody je obrovská a nekontrolovatelná." },
    { text: "Na s{i}lnici byl náledí, jezdilo se pomalu." },
    { text: "S{i}rup z lékárny chutil jako jahody." },
    { text: "S{y}n vypil s{i}rup rychle, aby přestala bolet hlava." },
    { text: "Chlapec jedl s{y}rový s{ý}r přímo z farmy." },
    { text: "S{y}tý s{y}n se u stolu ani nedotknul koláče." },
    { text: "Na s{y}chravém ránu si s{y}sel prohrabuje noru." },
    { text: "S{y}novec přivezl s{ý}r ze Slovenska jako dárek." },
    { text: "S{i}rotek ze školy byl velmi s{i}lný a nebál se ničeho." },
    { text: "S{y}čení hada nás varovalo, abychom se nepřibližovali." },
    { text: "S{i}réna záchranné služby zavyla a celá ulice se rozestoupila." },
    { text: "Na s{i}lvestrovský večírek jsme si oblékli masky a kostýmy." },
  ],

  v: [
    { text: "V{y} jste nejlepší třída, jakou jsme měli!" },
    { text: "V{y}dra říční si hraje u potoka každý den." },
    { text: "V{y}dra loví ryby s překvapivou obratností." },
    { text: "Pes v{y}l celou noc a nedal nikomu spát." },
    { text: "Vlci v{y}li na měsíc v noci za vesnicí." },
    { text: "Děti v{y}skaly radostí, když přijel cirkus." },
    { text: "V{y}skat se nesmí v knihovně ani v muzeu." },
    { text: "V{y}žle je štíhlý chrt, který byl šlechtěn na lov." },
    { text: "Závodní v{y}žle doběhlo jako první do cíle." },
    { text: "V{y}věšené výsledky testů překvapily celou třídu." },
    { text: "V{y}let do hor plánujeme na příští víkend." },
    { text: "V{ý}let do Prahy trval celý den." },
    { text: "V{ý}sledek pokusu byl zcela odlišný od očekávání." },
    { text: "V{ý}sledky vysvědčení přišly rodičům emailem." },
    { text: "Petr v{y}hrál šachový turnaj se skóre pět ku nule." },
    { text: "V{ý}hra v loterii změnila jejich životní situaci." },
    { text: "Pan učitel v{y}světlil zadání nové úlohy." },
    { text: "Záchranáři v{y}nesli raněného z hory na nosítkách." },
    { text: "Dělníci v{y}kopali základy pro nový dům." },
    { text: "Maminka v{y}právěla pohádku dětem před spaním." },
    { text: "V{ý}šku stromu jsme měřili pomocí tyče." },
    { text: "V{ý}šková budova dominuje centru města." },
    { text: "V{ý}hoda bydlení u lesa je čerstvý vzduch." },
    { text: "Má to své v{ý}hody i nev{ý}hody." },
    { text: "Otec v{y}robil ze dřeva hezký stůl na zahradu." },
    { text: "V{y}robek z keramiky zdobil poličku v pokoji." },
    { text: "V{ý}borný výkon sportovce ocenil celý stadión potleskem." },
    { text: "V{ý}chova dítěte vyžaduje trpělivost a lásku." },
    { text: "V{ý}uka jazyků v zahraničí pokračovala celé léto." },
    { text: "Na v{i}nici rostly ušlechtilé modré hrozny." },
    { text: "V{i}nař sbíral hrozny brzy ráno za rosy." },
    { text: "Červené v{í}no k hovězímu masu skvěle sedne." },
    { text: "V{í}la z pohádky přiletěla na zlatých křídlech." },
    { text: "Malá v{í}la pomáhala lidem v nouzi." },
    { text: "V{í}tězný tým dostal zlaté medaile a diplomy." },
    { text: "V{í}těz závodu slavnostně přijal pohár od starosty." },
    { text: "V{i}tamín C je důležitý pro obranyschopnost." },
    { text: "V{i}tamíny A, B a C podporují zdraví celého těla." },
    { text: "Silná v{i}chřice porazila desítky stromů v lese." },
    { text: "Před v{i}chřicí se skryli v pevném domě." },
    { text: "V{í}ra v dobrý výsledek pomáhá překonat překážky." },
    { text: "V{í}ru a naději si zachoval i v nejtěžší době." },
    { text: "V{i}rus chřipky se šíří kapénkovou infekcí." },
    { text: "Obraz v{i}sel na zdi ve velké výstavní síni." },
    { text: "Závodník v{i}děl cíl a přidal do tempa." },
    { text: "V{i}nit druhé za vlastní chyby není fér." },
    { text: "V{í}ra ve vlastní síly pomáhá k úspěchu." },
    { text: "V{í}kend trávíme u prarodičů na vesnici." },
    { text: "V{y}právění pohádky bylo tak poutavé, že nikdo nespal." },
    { text: "V{ý}povědní lhůta trvá tři měsíce." },
    { text: "Ve v{i}tríně cukrárny stály dorty ozdobené čokoládou a ovocem." },
    { text: "V{i}zitku s telefonním číslem mu předal na konci schůzky." },
    { text: "V{i}deo o životě žiraf sledovaly děti s otevřenými ústy." },
  ],

  z: [
    { text: "Čeština je náš mateřský jaz{y}k." },
    { text: "Cizí jaz{y}ky se učíme ve škole od třetí třídy." },
    { text: "Jaz{y}kový rozbor věty byl pro Petra obtížný." },
    { text: "Jaz{y}kověda zkoumá strukturu a vývoj jazyků." },
    { text: "Při angíně byl jaz{ý}ček zarudlý a bolestivý." },
    { text: "Tato řeka se naz{y}vá Vltava." },
    { text: "Jak se naz{y}vá tato skála? ptala se průvodkyně." },
    { text: "Naz{y}váme ho Honzou, i když se jmenuje Jan." },
    { text: "Jak se naz{y}vala ta hora, kam jsme vyjeli?" },
    { text: "Malá vesnička se naz{y}vala Lhotka a měla padesát domů." },
    { text: "Zvíře, které se naz{y}vá ježek, hledá potravu v noci." },
    { text: "Zv{y}k ranní kávy měl tatínek po celá léta." },
    { text: "Zv{y}k vstávat brzy ráno se mi osvědčil." },
    { text: "Zv{y}kl si vstávat v šest hodin každý den." },
    { text: "Snažil se zv{y}knout na nový rozvrh školy." },
    { text: "Zv{y}klost z mládí ho provázela celý život." },
    { text: "Zv{y}klý na komfort těžko snáší spartánské podmínky." },
    { text: "Naučit se novým zv{y}klostem trvá obvykle tři týdny." },
    { text: "Nový jaz{y}kový zákon byl schválen parlamentem." },
    { text: "Jaz{y}ková bariéra ztěžuje cestování do zahraničí." },
    { text: "Zv{y}kový zákon určoval chování lidí v minulosti." },
    { text: "Jak se tato ulice naz{y}vá? Ztratili jsme se." },
    { text: "Zv{y}kla si na nový rozvrh po dvou týdnech." },
    { text: "Zv{y}k je druhá přirozenost, říká se v přísloví." },
    { text: "Jaz{y}k se učí nejlépe v zemi, kde se jím mluví." },
    { text: "Z{í}tra máme výlet do hradu Karlštejn." },
    { text: "Z{í}třejší den bude plný překvapení pro všechny." },
    { text: "Z{i}ma letos přišla brzy a přinesla hodně sněhu." },
    { text: "Z{i}mní sporty jsou populární v horských oblastech." },
    { text: "Z{i}mní kabát si koupila na výprodejích." },
    { text: "Dostal z{i}mnici a musel si lehnout do postele." },
    { text: "Z{i}mnička ho trápila tři dny, pak se uzdravil." },
    { text: "Firma dosáhla velkého z{i}sku za druhé čtvrtletí." },
    { text: "Z{i}sk v podnikání závisí na mnoha faktorech." },
    { text: "Starý dědeček z{í}val a usnul v křesle po obědě." },
    { text: "Z{í}vání je nakažlivé, stačí vidět, jak někdo zívá." },
    { text: "Chlapec z{í}ral na obrazovku počítače celé odpoledne." },
    { text: "Z{í}rání do slunce může poškodit zrak." },
    { text: "Na bundě se pokazil z{i}p a nemohla ji zapnout." },
    { text: "Z{i}p na kapse kalhot bylo potřeba opravit." },
    { text: "Z{i}nek je kov důležitý pro lidské zdraví." },
    { text: "Z{i}nkový plech chrání stavby před korozí." },
    { text: "Z{i}mní příroda plná sněhu a ledu je kouzelná." },
    { text: "Čínský jaz{y}k se z{í}tra začneme učit ve škole." },
    { text: "Jaz{y}kový kurz začíná z{í}tra v osm hodin." },
    { text: "Ve zv{y}klostech je těžké něco měnit náhle." },
    { text: "Z{i}mní prázdniny si užíváme na horách na lyžích." },
    { text: "Z{i}ma v horách je tvrdá, ale krásná." },
    { text: "Z{i}sk z prodeje domu použili na nákup většího bytu." },
    { text: "Proč z{í}váš? Spíš málo?" },
    { text: "Firma dosáhla rekordního z{i}sku za posledních deset let." },
  ],
}

const GROUP_LABELS = {
  b: 'B', f: 'F', l: 'L', m: 'M', p: 'P', s: 'S', v: 'V', z: 'Z'
}

const GROUP_EXAMPLES = {
  b: 'být, bydlet, nábytek…',
  f: 'fyzika, fyzický…',
  l: 'lyže, lysý, lýtko…',
  m: 'myš, mýdlo, myslet…',
  p: 'pytel, pýcha, pyl…',
  s: 'syn, sýr, sytý…',
  v: 'vydra, výt, výsledek…',
  z: 'jazyk, zvyk, název…',
}

// ── App State ────────────────────────────────────────────────────────────────
let currentGroup = null
let currentQuestions = []
let currentIndex = 0
let sessionResults = []   // { sentenceText, blanks:[{answer,chosen}], allCorrect }
let pendingBlanks = []    // blanks in current question not yet answered
let currentBlanks = []    // all blanks in current question
let activeBlankIdx = -1   // which blank is currently selected

// ── Helpers ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function parseSentence(text) {
  const parts = []
  const blanksFound = []
  const re = /\{([iíyý])\}/g
  let last = 0, m
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push({ type: 'text', content: text.slice(last, m.index) })
    const answer = m[1]
    const isLong = answer === 'í' || answer === 'ý'
    const blankIdx = blanksFound.length
    blanksFound.push({ answer, chosen: null })
    parts.push({ type: 'blank', answer, isLong, blankIdx })
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ type: 'text', content: text.slice(last) })
  return { parts, blanks: blanksFound }
}

// ── Navigation ───────────────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'))
  document.getElementById(id).classList.add('active')
  window.scrollTo(0, 0)
}

// ── Home Screen ───────────────────────────────────────────────────────────────
function initHome() {
  const grid = document.getElementById('group-grid')
  grid.innerHTML = ''
  Object.keys(DICTIONARY).forEach(g => {
    const btn = document.createElement('button')
    btn.className = 'group-tile'
    btn.dataset.group = g
    btn.innerHTML = `<span class="tile-letter">${GROUP_LABELS[g]}</span><span class="tile-sub">${GROUP_EXAMPLES[g]}</span>`
    btn.addEventListener('click', () => startTest(g))
    grid.appendChild(btn)
  })
}

// ── Test ──────────────────────────────────────────────────────────────────────
function startTest(group) {
  currentGroup = group
  currentQuestions = shuffle(DICTIONARY[group]).slice(0, 10)
  currentIndex = 0
  sessionResults = []
  document.getElementById('test-group-label').textContent = `Skupina ${GROUP_LABELS[group]}`
  showScreen('screen-test')
  renderQuestion()
}

function renderQuestion() {
  const q = currentQuestions[currentIndex]
  const { parts, blanks } = parseSentence(q.text)
  currentBlanks = blanks
  pendingBlanks = blanks.map((_, i) => i)

  document.getElementById('progress-text').textContent = `${currentIndex + 1} / 10`
  const fill = ((currentIndex) / 10) * 100
  document.getElementById('progress-fill').style.width = fill + '%'

  const sentence = document.getElementById('sentence')
  sentence.innerHTML = ''

  parts.forEach(part => {
    if (part.type === 'text') {
      sentence.appendChild(document.createTextNode(part.content))
    } else {
      const btn = document.createElement('button')
      btn.className = 'blank-btn'
      btn.dataset.blankIdx = part.blankIdx
      btn.dataset.answer = part.answer
      btn.dataset.isLong = part.isLong ? '1' : '0'
      btn.textContent = '?'
      btn.addEventListener('click', () => openChoice(btn))
      sentence.appendChild(btn)
    }
  })

  document.getElementById('choice-panel').classList.add('hidden')
  activeBlankIdx = -1
}

function openChoice(blankBtn) {
  if (blankBtn.dataset.answered === '1') return
  const isLong = blankBtn.dataset.isLong === '1'
  document.getElementById('choice-i').textContent = isLong ? 'Í' : 'I'
  document.getElementById('choice-y').textContent = isLong ? 'Ý' : 'Y'
  activeBlankIdx = parseInt(blankBtn.dataset.blankIdx, 10)
  document.querySelectorAll('.blank-btn').forEach(b => b.classList.remove('active-blank-highlight'))
  blankBtn.classList.add('active-blank-highlight')
  document.getElementById('choice-panel').classList.remove('hidden')
}

function pickLetter(isI) {
  const idx = activeBlankIdx
  if (idx < 0) return

  const blankBtn = document.querySelector(`.blank-btn[data-blank-idx="${idx}"]`)
  if (!blankBtn || blankBtn.dataset.answered === '1') return

  const answer = blankBtn.dataset.answer
  const isLong = blankBtn.dataset.isLong === '1'
  const chosen = isLong ? (isI ? 'í' : 'ý') : (isI ? 'i' : 'y')
  const correct = chosen === answer

  // Lock this blank immediately
  activeBlankIdx = -1
  blankBtn.dataset.answered = '1'
  blankBtn.classList.remove('active-blank-highlight')
  blankBtn.textContent = chosen.toUpperCase()
  blankBtn.classList.add(correct ? 'blank-correct' : 'blank-wrong')
  currentBlanks[idx].chosen = chosen
  pendingBlanks = pendingBlanks.filter(i => i !== idx)
  document.getElementById('choice-panel').classList.add('hidden')

  // Animation (optional-chained so it never throws)
  if (correct) {
    blankBtn.animate?.([{ transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 250 })
  } else {
    blankBtn.animate?.([
      { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' },
      { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }
    ], { duration: 300 })
    blankBtn.title = `Správně: ${answer.toUpperCase()}`
  }

  // Advance after all blanks answered — runs regardless of animation support
  if (pendingBlanks.length === 0) {
    const allCorrect = currentBlanks.every(b => b.chosen === b.answer)
    sessionResults.push({
      sentenceText: currentQuestions[currentIndex].text,
      blanks: currentBlanks.map(b => ({ answer: b.answer, chosen: b.chosen })),
      allCorrect
    })
    if (allCorrect) showConfetti()
    setTimeout(nextQuestion, allCorrect ? 900 : 1800)
  }
}

function nextQuestion() {
  currentIndex++
  if (currentIndex >= 10) {
    showResults()
  } else {
    renderQuestion()
  }
}

// ── Confetti ──────────────────────────────────────────────────────────────────
function showConfetti() {
  const container = document.getElementById('confetti-container')
  container.innerHTML = ''
  const colors = ['#1976D2', '#43A047', '#FB8C00', '#E53935', '#8E24AA']
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div')
    el.className = 'confetti-piece'
    el.style.cssText = `
      left:${Math.random() * 100}%;
      background:${colors[i % colors.length]};
      animation-delay:${Math.random() * 0.3}s;
      animation-duration:${0.7 + Math.random() * 0.4}s;
    `
    container.appendChild(el)
  }
  setTimeout(() => { container.innerHTML = '' }, 1400)
}

// ── Sound ─────────────────────────────────────────────────────────────────────
function playResultSound(score) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    // Ascending chime: more notes = better score
    const notes = score >= 8
      ? [523.25, 659.25, 783.99, 1046.5]   // C E G C (radostný)
      : score >= 5
      ? [523.25, 659.25, 783.99]            // C E G
      : [523.25, 659.25]                    // C E (neutrální, ne smutný)
    let t = ctx.currentTime + 0.05
    notes.forEach(freq => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.22, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
      osc.start(t)
      osc.stop(t + 0.55)
      t += 0.18
    })
  } catch (_) {}
}

// ── Results ───────────────────────────────────────────────────────────────────
function showResults() {
  const score = sessionResults.filter(r => r.allCorrect).length
  playResultSound(score)
  document.getElementById('score-number').textContent = score
  document.getElementById('score-label').textContent =
    score === 10 ? 'Perfektní výsledek!' :
    score >= 8  ? 'Výborně!' :
    score >= 6  ? 'Dobře, ale dá se zlepšit.' :
    score >= 4  ? 'Procvičuj dál!' :
                  'Zkus to znovu!'

  const stars = document.getElementById('stars')
  const starCount = score >= 9 ? 3 : score >= 6 ? 2 : 1
  stars.textContent = '★'.repeat(starCount) + '☆'.repeat(3 - starCount)

  const list = document.getElementById('results-list')
  list.innerHTML = ''
  sessionResults.forEach((r, i) => {
    const li = document.createElement('li')
    li.className = r.allCorrect ? 'result-ok' : 'result-err'
    const icon = r.allCorrect ? '✓' : '✗'
    const display = r.sentenceText.replace(/\{([iíyý])\}/g, (_, a) => `[${a.toUpperCase()}]`)
    li.innerHTML = `<span class="result-icon">${icon}</span><span class="result-sentence">${display}</span>`
    if (!r.allCorrect) {
      const mistakes = r.blanks.filter(b => b.chosen !== b.answer)
        .map(b => `${b.chosen.toUpperCase()} → správně ${b.answer.toUpperCase()}`).join(', ')
      li.innerHTML += `<span class="result-mistake">${mistakes}</span>`
    }
    list.appendChild(li)
  })

  showScreen('screen-results')
}

function shareWhatsApp() {
  const score = sessionResults.filter(r => r.allCorrect).length
  const group = GROUP_LABELS[currentGroup]
  let text = `Vyjmenovaná slova – skupina ${group}\nVýsledek: ${score}/10\n\n`

  const mistakes = sessionResults.filter(r => !r.allCorrect)
  if (mistakes.length === 0) {
    text += 'Bez chyb!'
  } else {
    mistakes.forEach((r, i) => {
      const sentence = r.sentenceText.replace(/\{([iíyý])\}/g, (_, a) => a.toUpperCase())
      const err = r.blanks.filter(b => b.chosen !== b.answer)
        .map(b => `napsal(a) ${b.chosen.toUpperCase()}, správně ${b.answer.toUpperCase()}`).join('; ')
      text += `${i + 1}. ${sentence}\n   Chyba: ${err}\n`
    })
  }

  const url = 'https://wa.me/?text=' + encodeURIComponent(text)
  window.open(url, '_blank')
}

function retryTest() {
  startTest(currentGroup)
}

function goHome() {
  showScreen('screen-home')
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHome()

  document.getElementById('choice-i').addEventListener('click', () => pickLetter(true))
  document.getElementById('choice-y').addEventListener('click', () => pickLetter(false))
  document.getElementById('btn-whatsapp').addEventListener('click', shareWhatsApp)
  document.getElementById('btn-retry').addEventListener('click', retryTest)
  document.getElementById('btn-home').addEventListener('click', goHome)
  document.getElementById('btn-home-from-test').addEventListener('click', goHome)

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {})
  }
})
