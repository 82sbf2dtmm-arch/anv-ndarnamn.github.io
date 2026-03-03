let currentQuestion = 0;
let score = 0;
let quizQuestions = [];
let currentDifficulty = null;

// track selected year for quizzes and true/false
let currentQuizYear = '';
let currentTFYear = '';

// readable labels for year keys
const yearNames = {
  year7: 'År 7',
  year8: 'År 8',
  year9: 'År 9'
};

// human-readable names for each quiz key (used in memory headers etc.)
const sectionNames = {
  quiz1: 'Algebra',
  quiz2: 'Geometri',
  quiz3: 'Funktioner',
  quiz4: 'Sannolikhet',
  quiz5: 'Faktorisering',
  quiz6: 'Procent',
  quiz7: 'Potenslagar',
  quiz8: 'Grafer'
};

// derive quiz key from current HTML filename
function getCurrentSectionQuizKey() {
  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf('/') + 1).toLowerCase();
  switch(file) {
    case 'algebra.html': return 'quiz1';
    case 'geometri.html': return 'quiz2';
    case 'funktioner.html': return 'quiz3';
    case 'sannolikhet.html': return 'quiz4';
    case 'faktorisering.html': return 'quiz5';
    case 'procent.html': return 'quiz6';
    case 'potenslagar.html': return 'quiz7';
    case 'grafer.html': return 'quiz8';
    default: return '';
  }
}

// base data for each quiz; will be used by all three year sections
const quiz1Data = {
  enkla: [
    { question: 'Lös: x + 7 = 12', options: ['5', '19', '84', '-5'], correct: 0 },
    { question: 'Förenkla: 2a + 5a', options: ['7a', '10a', '3a', 'a'], correct: 0 },
    { question: 'Lös: 3x = 15', options: ['5', '18', '12', '45'], correct: 0 },
    { question: 'Vad är x om 2x + 2 = 8?', options: ['3', '4', '5', '6'], correct: 1 },
    { question: 'Förenkla: 6b - 2b', options: ['4b', '8b', '3b', '12b'], correct: 0 }
  ],
  medel: [
    { question: 'Lös: 4x - 3 = 13', options: ['4', '3', '5', '8'], correct: 0 },
    { question: 'Förenkla: 3(2x + 4) - 6', options: ['6x + 6', '6x + 12', '5x + 10', '2x + 1'], correct: 0 },
    { question: 'Lös: 2x + 5 = x + 12', options: ['7', '8', '6', '9'], correct: 0 },
    { question: 'Förenkla: 5x + 2y - 3x + 4y', options: ['2x + 6y', '8x + 6y', '2x + 2y', 'x + y'], correct: 0 },
    { question: 'Lös: (x + 3)/2 = 5', options: ['7', '10', '13', '4'], correct: 0 }
  ],
  svara: [
    { question: 'Lös: 3(x - 2) + 4 = 2x + 5', options: ['3', '5', '7', '9'], correct: 2 },
    { question: 'Förenkla: 2(3x - 4) - 3(x + 1) + 5', options: ['3x - 6', '3x + 2', '6x - 12', '3x - 10'], correct: 0 },
    { question: 'Lös: 2(x + 3) = 3(x - 1) + 7', options: ['2', '4', '6', '8'], correct: 0 },
    { question: 'Om 2x - 3 = y och y = 7, vad är x?', options: ['5', '3', '10', '2'], correct: 0 },
    { question: 'Förenkla: 4(2x + 1) - 2(3x - 2)', options: ['2x + 8', '8x + 8', '2x', 'x + 4'], correct: 0 }
  ]
};

const quiz2Data = {
  enkla: [
    { question: 'Vad är arean av en rektangel med längd 6 cm och bredd 4 cm?', options: ['24 cm²', '20 cm²', '10 cm²', '48 cm²'], correct: 0 },
    { question: 'Omkretsen av en kvadrat är 20 cm. Vad är längden på en sida?', options: ['5 cm', '10 cm', '20 cm', '4 cm'], correct: 0 },
    { question: 'En triangel har basen 10 cm och höjden 4 cm. Vad är arean?', options: ['20 cm²', '40 cm²', '14 cm²', '28 cm²'], correct: 0 },
    { question: 'Vad är omkretsen av en kvadrat med sida 7 cm?', options: ['28 cm', '49 cm', '14 cm', '21 cm'], correct: 0 },
    { question: 'En cirkel har radie 5 cm. Cirka vad är omkretsen? (π ≈ 3,14)', options: ['31,4 cm', '78,5 cm', '15,7 cm', '62,8 cm'], correct: 0 }
  ],
  medel: [
    { question: 'En rektangel har omkretsen 24 cm och längden 8 cm. Vad är bredden?', options: ['4 cm', '6 cm', '8 cm', '12 cm'], correct: 0 },
    { question: 'Vad är arean av en parallellogram med basen 12 cm och höjden 5 cm?', options: ['60 cm²', '34 cm²', '120 cm²', '17 cm²'], correct: 0 },
    { question: 'En triangel har två sidor på 5 cm och 6 cm. Om höjden är 4 cm, vad är arean?', options: ['12 cm²', '10 cm²', '20 cm²', '30 cm²'], correct: 0 },
    { question: 'Vad är arean av en cirkel med radie 4 cm? (π ≈ 3,14)', options: ['50,24 cm²', '25,12 cm²', '12,56 cm²', '200,96 cm²'], correct: 0 },
    { question: 'En trapets har parallella sidor på 8 cm och 12 cm, höjden 6 cm. Arean?', options: ['60 cm²', '48 cm²', '72 cm²', '96 cm²'], correct: 0 }
  ],
  svara: [
    { question: 'En pyramid har en kvadratisk bas med sida 5 cm och höjd 6 cm. Basarean?', options: ['25 cm²', '36 cm²', '60 cm²', '150 cm²'], correct: 0 },
    { question: 'En cylinder har radie 3 cm och höjd 8 cm. Vad är volymen? (π ≈ 3,14)', options: ['226,08 cm³', '75,36 cm³', '56,52 cm³', '452,16 cm³'], correct: 0 },
    { question: 'En triangel har omkrets 24 cm. En sida är 9 cm och en annan 8 cm. Den tredje sidan?', options: ['7 cm', '17 cm', '15 cm', '6 cm'], correct: 0 },
    { question: 'En romb har diagonaler på 12 cm och 16 cm. Vad är arean?', options: ['96 cm²', '192 cm²', '48 cm²', '144 cm²'], correct: 0 },
    { question: 'En sfär har radie 6 cm. Cirka vad är volymen? (π ≈ 3,14)', options: ['904,32 cm³', '452,16 cm³', '113,04 cm³', '1808,64 cm³'], correct: 0 }
  ]
};

// (continue with quiz3Data ... quiz8Data using same original arrays)

const quiz3Data = {
  enkla: [
    { question: 'Om f(x) = x + 3, vad är f(2)?', options: ['5', '6', '2', '3'], correct: 0 },
    { question: 'Vilka är koordinaterna för punkten där x = 2 och y = 4?', options: ['(2, 4)', '(4, 2)', '(6, 2)', '(2, 2)'], correct: 0 },
    { question: 'Om y = 2x, vad är y när x = 3?', options: ['5', '6', '8', '1'], correct: 1 },
    { question: 'Vilken är lutningen på linjen y = 2x + 1?', options: ['1', '2', '3', '-2'], correct: 1 },
    { question: 'Vad är y-värdet när x = 0 för linjen y = 3x + 2?', options: ['0', '2', '3', '5'], correct: 1 }
  ],
  medel: [
    { question: 'Om f(x) = 2x - 3, vad är f(5)?', options: ['7', '10', '13', '8'], correct: 0 },
    { question: 'Vilken punkt ligger på linjen y = x + 2?', options: ['(1, 3)', '(2, 5)', '(1, 2)', '(0, 0)'], correct: 0 },
    { question: 'Om g(x) = x² och x = 3, vad är g(3)?', options: ['6', '9', '12', '3'], correct: 1 },
    { question: 'Vilket är x-värdet när y = 0 på linjen y = 2x - 6?', options: ['3', '6', '-3', '12'], correct: 0 },
    { question: 'Vilken är lutningen mellan punkterna (1, 2) och (3, 6)?', options: ['1', '2', '3', '4'], correct: 1 }
  ],
  svara: [
    { question: 'Om f(x) = 3x² - 2x + 1, vad är f(2)?', options: ['9', '12', '15', '11'], correct: 0 },
    { question: 'En linje går genom (0, 3) och (2, 7). Vad är ekvationen?', options: ['y = 2x + 3', 'y = x + 3', 'y = 2x - 3', 'y = 3x + 2'], correct: 0 },
    { question: 'Vilken är lutningen på linjen 2y = 4x + 6?', options: ['1', '2', '3', '4'], correct: 1 },
    { question: 'Om f(x) = (x + 1)/(x - 2), vad är f(3)?', options: ['4', '2', '1', '3'], correct: 0 },
    { question: 'Två linjers lutningar är 2 och -1/2. Vilken relation har de?', options: ['Parallella', 'Vinkelräta', 'Sammanfallande', 'Skev'], correct: 1 }
  ]
};

const quiz4Data = {
  enkla: [
    { question: 'Vad är sannolikheten att få krona när man slår ett mynt?', options: ['0,25', '0,5', '0,75', '1'], correct: 1 },
    { question: 'En påse har 3 röda och 2 blå bollar. Sannolikheten att dra röd?', options: ['2/5', '3/5', '1/5', '0,5'], correct: 1 },
    { question: 'Hur många möjliga utfall finns det när man slår en tärning?', options: ['4', '5', '6', '8'], correct: 2 },
    { question: 'Vad är sannolikheten att få en sexa på en tärning?', options: ['1/6', '1/3', '1/2', '2/6'], correct: 0 },
    { question: 'En lott-drej har 10 lotter. Alla är utomfrån identiska. Sannolikhet för vinstlott?', options: ['1/10', '10%', '0,1', 'Alla rätt'], correct: 3 }
  ],
  medel: [
    { question: 'Vad är sannolikheten att få två sexor när man slår två tärningar?', options: ['1/6', '1/12', '1/36', '2/36'], correct: 2 },
    { question: 'En påse har 4 röda, 3 blå och 3 gröna bollar. Sannolikhet för röd?', options: ['1/3', '1/4', '2/5', '1/2'], correct: 1 },
    { question: 'Du drar ett kort från kortlek. Sannolikheten för hjärta?', options: ['1/4', '1/13', '1/26', '4/13'], correct: 0 },
    { question: 'Två mynt kastas. Sannolikheten för två kronor?', options: ['1/4', '1/2', '1/3', '2/3'], correct: 0 },
    { question: 'En tärning kastas två gånger. Sannolikheten för två likadana?', options: ['1/6', '6/36', '1/2', '5/6'], correct: 1 }
  ],
  svara: [
    { question: 'Du drar två kort utan återläggning. Sannolikhet för två hjärtor?', options: ['51/2652', '13/52', '1/16', '12/51'], correct: 0 },
    { question: 'En påse: 5 röda, 3 blå. Du drar 2 utan återläggning. Båda röda?', options: ['25/56', '10/56', '5/8', '10/14'], correct: 1 },
    { question: 'På ett lotteri är 1000 lotter. 50 är vinstlotter. Sannolikhet för 1 lott?', options: ['1/20', '0,05', '5%', 'Alla rätt'], correct: 3 },
    { question: 'Sannolikheten att få minst en sexa när två tärningar kastas?', options: ['11/36', '1/6', '1/36', '10/36'], correct: 0 },
    { question: 'Tre mynt kastas. Sannolikheten för minst en krona?', options: ['1/2', '3/8', '7/8', '1/8'], correct: 2 }
  ]
};

const quiz5Data = {
  enkla: [
    { question: 'Faktorisera: x² + 3x', options: ['x(x + 3)', '(x + 3)²', 'x² + 3', '(x - 3)(x + 3)'], correct: 0 },
    { question: 'Faktorisera: 2a + 2b', options: ['2(a + b)', '2ab', 'a + b', '(a + b)²'], correct: 0 },
    { question: 'Faktorisera: x² - 4', options: ['(x - 2)(x + 2)', '(x - 2)²', '(x + 2)²', 'x(x - 4)'], correct: 0 },
    { question: 'Faktorisera: 3x² - 6x', options: ['3x(x - 2)', '3(x² - 2x)', '6x(x - 1)', '3x(x + 2)'], correct: 0 },
    { question: 'Faktorisera: a² + 2a + 1', options: ['(a + 1)²', '(a - 1)²', 'a(a + 2) + 1', '(a + 1)(a - 1)'], correct: 0 }
  ],
  medel: [
    { question: 'Faktorisera: x² + 5x + 6', options: ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x - 2)(x - 3)', '(x + 5)(x + 1)'], correct: 0 },
    { question: 'Faktorisera: x² - 7x + 12', options: ['(x - 3)(x - 4)', '(x - 2)(x - 6)', '(x + 3)(x - 4)', '(x - 1)(x - 12)'], correct: 0 },
    { question: 'Faktorisera: 4x² - 9', options: ['(2x - 3)(2x + 3)', '(2x - 3)²', '(4x - 3)(x + 3)', '(2x)² - 3²'], correct: 0 },
    { question: 'Faktorisera: x² - 2x - 8', options: ['(x - 4)(x + 2)', '(x + 2)(x + 4)', '(x - 2)(x + 8)', '(x - 8)(x + 1)'], correct: 0 },
    { question: 'Faktorisera: 2x² + 5x + 3', options: ['(2x + 3)(x + 1)', '(2x + 1)(x + 3)', '(x + 3)(2x + 1)', '2(x² + 2x) + 3'], correct: 0 }
  ],
  svara: [
    { question: 'Faktorisera: x³ + 3x² - x - 3', options: ['(x + 3)(x² - 1)', '(x + 3)(x - 1)(x + 1)', '(x² + 3)(x - 1)', 'Både a och b'], correct: 3 },
    { question: 'Faktorisera helt: 3x³ - 12x', options: ['3x(x² - 4)', '3x(x - 2)(x + 2)', 'x(3x² - 12)', 'Både a och b'], correct: 3 },
    { question: 'Faktorisera: x⁴ - 16', options: ['(x² - 4)(x² + 4)', '(x - 2)(x + 2)(x² + 4)', '(x² - 4)²', '(x - 2)²(x + 2)²'], correct: 1 },
    { question: 'Faktorisera: x² + 4x + 4 - y²', options: ['(x + 2 - y)(x + 2 + y)', '(x² + 4x + 4)(1 - y²)', '((x + 2)² - y²)', 'Både a och c'], correct: 3 },
    { question: 'Faktorisera: a³ - b³', options: ['(a - b)(a² + ab + b²)', '(a - b)³', '(a - b)(a + b)²', '(a - b)(a² - ab + b²)'], correct: 0 }
  ]
};

const quiz6Data = {
  enkla: [
    { question: 'Vad är 10% av 50?', options: ['5', '10', '15', '50'], correct: 0 },
    { question: 'En vara kostar 200 kr. Efter 50% rabatt kostar den?', options: ['100 kr', '150 kr', '200 kr', '250 kr'], correct: 0 },
    { question: 'Vad är 25% av 100?', options: ['20', '25', '50', '75'], correct: 1 },
    { question: 'En vara höjs från 100 kr till 110 kr. Höjningen är?', options: ['10%', '20%', '5%', '110%'], correct: 0 },
    { question: 'Vad är 1% av 1000?', options: ['1', '10', '100', '1000'], correct: 1 }
  ],
  medel: [
    { question: 'En elev får 16 poäng av 20. Procent rätt?', options: ['75%', '80%', '85%', '90%'], correct: 1 },
    { question: 'En vara kostar 400 kr och får 25% rabatt. Nya priset?', options: ['100 kr', '200 kr', '300 kr', '375 kr'], correct: 2 },
    { question: 'En population växer från 500 till 600. Tillväxten är?', options: ['10%', '20%', '25%', '30%'], correct: 1 },
    { question: 'En vara kostade 80 kr och kostar nu 100 kr. Höjningen?', options: ['15%', '20%', '25%', '30%'], correct: 2 },
    { question: 'Vad är 15% av 200?', options: ['15', '20', '25', '30'], correct: 3 }
  ],
  svara: [
    { question: 'En vara är på rea. Först -20%, sen ytterligare -10%. Summa rabatt?', options: ['30%', '28%', '32%', '25%'], correct: 1 },
    { question: 'Ett ursprungligt pris är 500 kr. Efter rabatt: 350 kr. Rabattprocent?', options: ['20%', '25%', '30%', '35%'], correct: 2 },
    { question: 'En väg ökar från 2000 m till 2500 m. Ökningen?', options: ['20%', '25%', '30%', '40%'], correct: 1 },
    { question: 'En vara får först +50%, sen -50%. Slutpriset jämfört med start?', options: ['Samma', '25% lägre', '25% högre', '75% högre'], correct: 1 },
    { question: 'En årslön är 400 000 kr. Löneökning på 5,5%. Ny lön?', options: ['420 000', '422 000', '430 000', '435 000'], correct: 1 }
  ]
};

const quiz7Data = {
  enkla: [
    { question: 'Vad är 2²?', options: ['2', '4', '8', '16'], correct: 1 },
    { question: 'Vad är 3³?', options: ['6', '9', '27', '81'], correct: 2 },
    { question: 'Vad är 10¹?', options: ['1', '10', '100', '1000'], correct: 1 },
    { question: 'Vad är 5⁰?', options: ['0', '1', '5', '-1'], correct: 1 },
    { question: 'Vad är 4²?', options: ['8', '12', '16', '24'], correct: 2 }
  ],
  medel: [
    { question: 'Förenkla: 2² · 2³', options: ['2⁵', '2⁶', '4⁵', '2⁶'], correct: 0 },
    { question: 'Förenkla: 3⁴/3²', options: ['3²', '3⁶', '9', 'Både a och c'], correct: 3 },
    { question: 'Vad är (2²)³?', options: ['2⁵', '2⁶', '64', 'Både b och c'], correct: 3 },
    { question: 'Förenkla: x⁵ · x³', options: ['x⁸', 'x²', 'x¹⁵', 'x³'], correct: 0 },
    { question: 'Vad är 2⁻¹?', options: ['0,5', '2', '-2', '0.1'], correct: 0 }
  ],
  svara: [
    { question: 'Förenkla: (2x)³', options: ['2x³', '8x³', '6x³', '2x'], correct: 1 },
    { question: 'Förenkla: (a²b)³/(ab²)', options: ['a⁵b', 'a⁶b', 'a⁵b³', 'a⁴b'], correct: 0 },
    { question: 'Vad är 2⁻³?', options: ['1/8', '1/2', '-8', '1/6'], correct: 0 },
    { question: 'Förenkla: (3⁻²)²', options: ['1/81', '1/9', '81', '9'], correct: 0 },
    { question: 'Förenkla: (x²y³)²/(xy)³', options: ['xy', 'x⁴y⁶/x³y³', 'xy³', 'x/y'], correct: 2 }
  ]
};

const quiz8Data = {
  enkla: [
    { question: 'Vilka är koordinaterna för origo?', options: ['(0, 0)', '(1, 1)', '(0, 1)', '(-1, -1)'], correct: 0 },
    { question: 'Vad är x-koordinaten för punkten (5, 3)?', options: ['3', '5', '8', '15'], correct: 1 },
    { question: 'En horisontell linje har lutningen?', options: ['positiv', 'negativ', 'noll', 'odefinierad'], correct: 2 },
    { question: 'I vilken kvadrant ligger (3, 2)?', options: ['I', 'II', 'III', 'IV'], correct: 0 },
    { question: 'Vilken punkt ligger på linjen y = x?', options: ['(1, 1)', '(1, 2)', '(2, 1)', '(0, 1)'], correct: 0 }
  ],
  medel: [
    { question: 'Lutningen mellan (0, 0) och (2, 4) är?', options: ['1', '2', '4', '6'], correct: 1 },
    { question: 'I vilken kvadrant ligger (-3, 4)?', options: ['I', 'II', 'III', 'IV'], correct: 1 },
    { question: 'Vilken är y-skärningen för y = 2x + 3?', options: ['2', '3', '5', '0'], correct: 1 },
    { question: 'En vertikal linje har lutningen?', options: ['0', '1', 'odefinierad', 'oändlig'], correct: 2 },
    { question: 'Vilken lutning har y = -3x + 2?', options: ['2', '-3', '3', '-2'], correct: 1 }
  ],
  svara: [
    { question: 'Ekvationen för en linje genom (0, 3) och (2, 7) är?', options: ['y = 2x + 3', 'y = x + 3', 'y = 2x + 1', 'y = 3x - 3'], correct: 0 },
    { question: 'Två linjer med lutning 2 och -1/2. Vilken relation?', options: ['Parallella', 'Vinkelräta', 'Samma linje', 'Skev'], correct: 1 },
    { question: 'Avståndet mellan (0, 0) och (3, 4) är?', options: ['5', '7', '12', '1'], correct: 0 },
    { question: 'Grafen y = x² är en?', options: ['rät linje', 'parabel', 'hyperbel', 'ellips'], correct: 1 },
    { question: 'Vilken punkt ligger INTE på y = x² - 1?', options: ['(0, -1)', '(2, 3)', '(1, 0)', '(2, 4)'], correct: 3 }
  ]
};

const quizzes = {
  quiz1: { year7: quiz1Data, year8: quiz1Data, year9: quiz1Data },
  quiz2: { year7: quiz2Data, year8: quiz2Data, year9: quiz2Data },
  quiz3: { year7: quiz3Data, year8: quiz3Data, year9: quiz3Data },
  quiz4: { year7: quiz4Data, year8: quiz4Data, year9: quiz4Data },
  quiz5: { year7: quiz5Data, year8: quiz5Data, year9: quiz5Data },
  quiz6: { year7: quiz6Data, year8: quiz6Data, year9: quiz6Data },
  quiz7: { year7: quiz7Data, year8: quiz7Data, year9: quiz7Data },
  quiz8: { year7: quiz8Data, year8: quiz8Data, year9: quiz8Data }
};

// derive memory pairs from quiz data automatically
const memoryData = {};
Object.keys(quizzes).forEach(qKey => {
  memoryData[qKey] = {};
  ['year7','year8','year9'].forEach(year => {
    const pairs = [];
    const yearObj = quizzes[qKey][year];
    Object.values(yearObj).forEach(arr => {
      arr.forEach(item => {
        pairs.push({ q: item.question, a: item.options[item.correct] });
      });
    });
    memoryData[qKey][year] = pairs; // should be 15 items
  });
});

// CENTRALIZED SANT ELLER FALSKT (TRUE / FALSE) BANK
const trueFalseBank = {
  quiz1: {
    enkla: [
      { statement: '2x + 3 = 11 när x = 4.', answer: true },
      { statement: 'Om x = 2, så är x² = 6.', answer: false },
      { statement: 'Summan av 2a och 3a är 5a.', answer: true },
      { statement: 'Om y = 2x och x = 3, då är y = 5.', answer: false },
      { statement: '4x = 20 ger x = 5.', answer: true },
      { statement: 'x + x = 2x är en algebraisk sanning.', answer: true },
      { statement: '0 är ett negativt tal.', answer: false },
      { statement: 'x·0 = 0 för alla x.', answer: true },
      { statement: '2(x + 3) = 2x + 6.', answer: true },
      { statement: 'x - x = 1 för alla x.', answer: false }
    ],
    medel: [
      { statement: '2x + 3 = 11 när x = 4.', answer: true },
      { statement: 'Om x = 2, så är x² = 6.', answer: false },
      { statement: 'Summan av 2a och 3a är 5a.', answer: true },
      { statement: 'Om y = 2x och x = 3, då är y = 5.', answer: false },
      { statement: '4x = 20 ger x = 5.', answer: true },
      { statement: 'x + x = 2x är en algebraisk sanning.', answer: true },
      { statement: '0 är ett negativt tal.', answer: false },
      { statement: 'x·0 = 0 för alla x.', answer: true },
      { statement: '2(x + 3) = 2x + 6.', answer: true },
      { statement: 'x - x = 1 för alla x.', answer: false }
    ],
    svara: [
      { statement: '2x + 3 = 11 när x = 4.', answer: true },
      { statement: 'Om x = 2, så är x² = 6.', answer: false },
      { statement: 'Summan av 2a och 3a är 5a.', answer: true },
      { statement: 'Om y = 2x och x = 3, då är y = 5.', answer: false },
      { statement: '4x = 20 ger x = 5.', answer: true },
      { statement: 'x + x = 2x är en algebraisk sanning.', answer: true },
      { statement: '0 är ett negativt tal.', answer: false },
      { statement: 'x·0 = 0 för alla x.', answer: true },
      { statement: '2(x + 3) = 2x + 6.', answer: true },
      { statement: 'x - x = 1 för alla x.', answer: false }
    ]
  },
  quiz2: {
    enkla: [
      { statement: 'En triangel kan ha tre räta vinklar.', answer: false },
      { statement: 'En cirkels omkrets är proportionell mot dess diameter.', answer: true },
      { statement: 'En likbent triangel har minst två lika sidor.', answer: true },
      { statement: 'Summan av vinklarna i en triangel är 180°.', answer: true },
      { statement: 'En kvadrat är alltid en rektangel.', answer: true },
      { statement: 'En cirkels area ökar linjärt med radien.', answer: false },
      { statement: 'En rätvinklig triangel kan ha en vinkel större än 90°.', answer: false },
      { statement: 'En parallellogram har mittemot varandra lika vinklar.', answer: true },
      { statement: 'En cirkels diameter är dubbelt så lång som radien.', answer: true },
      { statement: 'En kvadrat har alltid fyra lika vinklar.', answer: true }
    ],
    medel: [
      { statement: 'En triangel kan ha tre räta vinklar.', answer: false },
      { statement: 'En cirkels omkrets är proportionell mot dess diameter.', answer: true },
      { statement: 'En likbent triangel har minst två lika sidor.', answer: true },
      { statement: 'Summan av vinklarna i en triangel är 180°.', answer: true },
      { statement: 'En kvadrat är alltid en rektangel.', answer: true },
      { statement: 'En cirkels area ökar linjärt med radien.', answer: false },
      { statement: 'En rätvinklig triangel kan ha en vinkel större än 90°.', answer: false },
      { statement: 'En parallellogram har mittemot varandra lika vinklar.', answer: true },
      { statement: 'En cirkels diameter är dubbelt så lång som radien.', answer: true },
      { statement: 'En kvadrat har alltid fyra lika vinklar.', answer: true }
    ],
    svara: [
      { statement: 'En triangel kan ha tre räta vinklar.', answer: false },
      { statement: 'En cirkels omkrets är proportionell mot dess diameter.', answer: true },
      { statement: 'En likbent triangel har minst två lika sidor.', answer: true },
      { statement: 'Summan av vinklarna i en triangel är 180°.', answer: true },
      { statement: 'En kvadrat är alltid en rektangel.', answer: true },
      { statement: 'En cirkels area ökar linjärt med radien.', answer: false },
      { statement: 'En rätvinklig triangel kan ha en vinkel större än 90°.', answer: false },
      { statement: 'En parallellogram har mittemot varandra lika vinklar.', answer: true },
      { statement: 'En cirkels diameter är dubbelt så lång som radien.', answer: true },
      { statement: 'En kvadrat har alltid fyra lika vinklar.', answer: true }
    ]
  },
  quiz3: {
    enkla: [
      { statement: 'Funktionen y = 2x + 1 är linjär.', answer: true },
      { statement: 'En andragradsekvation är alltid en rät linje.', answer: false },
      { statement: 'En funktion kan ha flera y-värden för samma x-värde.', answer: false },
      { statement: 'En konstant funktion har lutning 0.', answer: true },
      { statement: 'y = x² är en funktion.', answer: true },
      { statement: 'En funktion måste vara kontinuerlig.', answer: false },
      { statement: 'En linje med lutning 0 är horisontell.', answer: true },
      { statement: 'En funktion kan endast anta positiva värden.', answer: false },
      { statement: 'Inversen av y = 2x + 3 är en linje.', answer: true },
      { statement: 'En funktion kan ha flera definitionsområden.', answer: true }
    ],
    medel: [
      { statement: 'Funktionen y = 2x + 1 är linjär.', answer: true },
      { statement: 'En andragradsekvation är alltid en rät linje.', answer: false },
      { statement: 'En funktion kan ha flera y-värden för samma x-värde.', answer: false },
      { statement: 'En Konstant funktion har lutning 0.', answer: true },
      { statement: 'y = x² är en funktion.', answer: true },
      { statement: 'En funktion måste vara kontinuerlig.', answer: false },
      { statement: 'En linje med lutning 0 är horisontell.', answer: true },
      { statement: 'En funktion kan endast anta positiva värden.', answer: false },
      { statement: 'Inversen av y = 2x + 3 är en linje.', answer: true },
      { statement: 'En funktion kan ha flera definitionsområden.', answer: true }
    ],
    svara: [
      { statement: 'Funktionen y = 2x + 1 är linjär.', answer: true },
      { statement: 'En andragradsekvation är alltid en rät linje.', answer: false },
      { statement: 'En funktion kan ha flera y-värden för samma x-värde.', answer: false },
      { statement: 'En konstant funktion har lutning 0.', answer: true },
      { statement: 'y = x² är en funktion.', answer: true },
      { statement: 'En funktion måste vara kontinuerlig.', answer: false },
      { statement: 'En linje med lutning 0 är horisontell.', answer: true },
      { statement: 'En funktion kan endast anta positiva värden.', answer: false },
      { statement: 'Inversen av y = 2x + 3 är en linje.', answer: true },
      { statement: 'En funktion kan ha flera definitionsområden.', answer: true }
    ]
  },
  quiz4: {
    enkla: [
      { statement: 'Sannolikheten för ett säkerställt utfall är 1.', answer: true },
      { statement: 'Sannolikheter kan vara större än 1.', answer: false },
      { statement: 'Om två händelser är oberoende påverkar de inte varandra.', answer: true },
      { statement: 'Sannolikheten för något och dess komplement summerar till 1.', answer: true },
      { statement: 'Ett rättvist mynt ger alltid sannolikhet 0.7 för krona.', answer: false },
      { statement: 'Vid två oberoende händelser multipliceras sannolikheterna.', answer: true },
      { statement: 'Sannolikheten för minst en av två oberoende händelser är summan av sannolikheterna.', answer: false },
      { statement: 'Sannolikheter uttrycks alltid i procent.', answer: false },
      { statement: 'Sannolikhet 0 betyder att utfall inte kan inträffa.', answer: true },
      { statement: 'Sannolikhet 1 betyder utfall alltid inträffar.', answer: true }
    ],
    medel: [
      { statement: 'Sannolikheten för ett säkerställt utfall är 1.', answer: true },
      { statement: 'Sannolikheter kan vara större än 1.', answer: false },
      { statement: 'Om två händelser är oberoende påverkar de inte varandra.', answer: true },
      { statement: 'Sannolikheten för något och dess komplement summerar till 1.', answer: true },
      { statement: 'Ett rättvist mynt ger alltid sannolikhet 0.7 för krona.', answer: false },
      { statement: 'Vid två oberoende händelser multipliceras sannolikheterna.', answer: true },
      { statement: 'Sannolikheten för minst en av två oberoende händelser är summan av sannolikheterna.', answer: false },
      { statement: 'Sannolikheter uttrycks alltid i procent.', answer: false },
      { statement: 'Sannolikhet 0 betyder att utfall inte kan inträffa.', answer: true },
      { statement: 'Sannolikhet 1 betyder utfall alltid inträffar.', answer: true }
    ],
    svara: [
      { statement: 'Sannolikheten för ett säkerställt utfall är 1.', answer: true },
      { statement: 'Sannolikheter kan vara större än 1.', answer: false },
      { statement: 'Om två händelser är oberoende påverkar de inte varandra.', answer: true },
      { statement: 'Sannolikheten för något och dess komplement summerar till 1.', answer: true },
      { statement: 'Ett rättvist mynt ger alltid sannolikhet 0.7 för krona.', answer: false },
      { statement: 'Vid två oberoende händelser multipliceras sannolikheterna.', answer: true },
      { statement: 'Sannolikheten för minst en av två oberoende händelser är summan av sannolikheterna.', answer: false },
      { statement: 'Sannolikheter uttrycks alltid i procent.', answer: false },
      { statement: 'Sannolikhet 0 betyder att utfall inte kan inträffa.', answer: true },
      { statement: 'Sannolikhet 1 betyder utfall alltid inträffar.', answer: true }
    ]
  },
  quiz5: {
    enkla: [
      { statement: '2(x + 1) = 2x + 2.', answer: true },
      { statement: 'x² - y² = (x - y)(x + y).', answer: true },
      { statement: 'a³ - b³ faktoreras som (a - b)(a² + ab + b²).', answer: true },
      { statement: '3x³ - 12x kan faktoriseras med x som faktor.', answer: true },
      { statement: 'x⁴ - 16 är inte en differens av kvadrater.', answer: false },
      { statement: 'x² + 4x + 4 - y² kan skrivas som (x + 2 - y)(x + 2 + y).', answer: true },
      { statement: 'Faktorisering gäller endast positiva tal.', answer: false },
      { statement: 'x - x = 0 är ett korrekt faktoriseringsexempel.', answer: false },
      { statement: 'En faktor kan vara 1.', answer: true },
      { statement: 'a³ + b³ faktoreras på samma sätt som a³ - b³.', answer: false }
    ],
    medel: [
      { statement: '2(x + 1) = 2x + 2.', answer: true },
      { statement: 'x² - y² = (x - y)(x + y).', answer: true },
      { statement: 'a³ - b³ faktoreras som (a - b)(a² + ab + b²).', answer: true },
      { statement: '3x³ - 12x kan faktoriseras med x som faktor.', answer: true },
      { statement: 'x⁴ - 16 är inte en differens av kvadrater.', answer: false },
      { statement: 'x² + 4x + 4 - y² kan skrivas som (x + 2 - y)(x + 2 + y).', answer: true },
      { statement: 'Faktorisering gäller endast positiva tal.', answer: false },
      { statement: 'x - x = 0 är ett korrekt faktoriseringsexempel.', answer: false },
      { statement: 'En faktor kan vara 1.', answer: true },
      { statement: 'a³ + b³ faktoreras på samma sätt som a³ - b³.', answer: false }
    ],
    svara: [
      { statement: '2(x + 1) = 2x + 2.', answer: true },
      { statement: 'x² - y² = (x - y)(x + y).', answer: true },
      { statement: 'a³ - b³ faktoreras som (a - b)(a² + ab + b²).', answer: true },
      { statement: '3x³ - 12x kan faktoriseras med x som faktor.', answer: true },
      { statement: 'x⁴ - 16 är inte en differens av kvadrater.', answer: false },
      { statement: 'x² + 4x + 4 - y² kan skrivas som (x + 2 - y)(x + 2 + y).', answer: true },
      { statement: 'Faktorisering gäller endast positiva tal.', answer: false },
      { statement: 'x - x = 0 är ett korrekt faktoriseringsexempel.', answer: false },
      { statement: 'En faktor kan vara 1.', answer: true },
      { statement: 'a³ + b³ faktoreras på samma sätt som a³ - b³.', answer: false }
    ]
  },
  quiz6: {
    enkla: [
      { statement: '10% av 50 är 5.', answer: true },
      { statement: '50% rabatt på 200 kr ger 100 kr.', answer: true },
      { statement: '25% av 100 är 25.', answer: true },
      { statement: 'En höjning från 100 till 110 är 10%.', answer: true },
      { statement: '1% av 1000 är 1.', answer: false },
      { statement: 'Procent kan användas för att jämföra förändringar.', answer: true },
      { statement: 'En prisökning från 80 till 100 är 20%.', answer: true },
      { statement: 'Om något minskar med 50% och sedan 50% igen är det kvar 25%.', answer: true },
      { statement: 'Procenttal kan vara negativa.', answer: true },
      { statement: 'Procent uttrycks aldrig med decimaltal.', answer: false }
    ],
    medel: [
      { statement: '10% av 50 är 5.', answer: true },
      { statement: '50% rabatt på 200 kr ger 100 kr.', answer: true },
      { statement: '25% av 100 är 25.', answer: true },
      { statement: 'En höjning från 100 till 110 är 10%.', answer: true },
      { statement: '1% av 1000 är 1.', answer: false },
      { statement: 'Procent kan användas för att jämföra förändringar.', answer: true },
      { statement: 'En prisökning från 80 till 100 är 20%.', answer: true },
      { statement: 'Om något minskar med 50% och sedan 50% igen är det kvar 25%.', answer: true },
      { statement: 'Procenttal kan vara negativa.', answer: true },
      { statement: 'Procent uttrycks aldrig med decimaltal.', answer: false }
    ],
    svara: [
      { statement: '10% av 50 är 5.', answer: true },
      { statement: '50% rabatt på 200 kr ger 100 kr.', answer: true },
      { statement: '25% av 100 är 25.', answer: true },
      { statement: 'En höjning från 100 till 110 är 10%.', answer: true },
      { statement: '1% av 1000 är 1.', answer: false },
      { statement: 'Procent kan användas för att jämföra förändringar.', answer: true },
      { statement: 'En prisökning från 80 till 100 är 20%.', answer: true },
      { statement: 'Om något minskar med 50% och sedan 50% igen är det kvar 25%.', answer: true },
      { statement: 'Procenttal kan vara negativa.', answer: true },
      { statement: 'Procent uttrycks aldrig med decimaltal.', answer: false }
    ]
  },
  quiz7: {
    enkla: [
      { statement: '2² = 4.', answer: true },
      { statement: '3³ = 27.', answer: true },
      { statement: '5⁰ = 1.', answer: true },
      { statement: '2⁻¹ = 2.', answer: false },
      { statement: '(2²)³ = 2⁶.', answer: true },
      { statement: 'aⁿ · aᵐ = aⁿ⁺ᵐ.', answer: true },
      { statement: 'a⁰ = 0 för alla a.', answer: false },
      { statement: '2⁻³ = 1/8.', answer: true },
      { statement: 'Potenslagar gäller endast för heltal.', answer: false },
      { statement: '(x²)³ = x⁶.', answer: true }
    ],
    medel: [
      { statement: '2² = 4.', answer: true },
      { statement: '3³ = 27.', answer: true },
      { statement: '5⁰ = 1.', answer: true },
      { statement: '2⁻¹ = 2.', answer: false },
      { statement: '(2²)³ = 2⁶.', answer: true },
      { statement: 'aⁿ · aᵐ = aⁿ⁺ᵐ.', answer: true },
      { statement: 'a⁰ = 0 för alla a.', answer: false },
      { statement: '2⁻³ = 1/8.', answer: true },
      { statement: 'Potenslagar gäller endast för heltal.', answer: false },
      { statement: '(x²)³ = x⁶.', answer: true }
    ],
    svara: [
      { statement: '2² = 4.', answer: true },
      { statement: '3³ = 27.', answer: true },
      { statement: '5⁰ = 1.', answer: true },
      { statement: '2⁻¹ = 2.', answer: false },
      { statement: '(2²)³ = 2⁶.', answer: true },
      { statement: 'aⁿ · aᵐ = aⁿ⁺ᵐ.', answer: true },
      { statement: 'a⁰ = 0 för alla a.', answer: false },
      { statement: '2⁻³ = 1/8.', answer: true },
      { statement: 'Potenslagar gäller endast för heltal.', answer: false },
      { statement: '(x²)³ = x⁶.', answer: true }
    ]
  },
  quiz8: {
    enkla: [
      { statement: 'Origo är (0, 0).', answer: true },
      { statement: 'Punkten (5, 3) har x-koordinat 3.', answer: false },
      { statement: 'En horisontell linje har lutning 0.', answer: true },
      { statement: '(3, 2) ligger i kvadrant I.', answer: true },
      { statement: 'Punkten (1, 1) ligger på y = x.', answer: true },
      { statement: 'Lutningen mellan (0,0) och (2,4) är 2.', answer: true },
      { statement: 'En vertikal linje har odefinierad lutning.', answer: true },
      { statement: 'Grafen y = x² är en parabel.', answer: true },
      { statement: 'Avståndet mellan (0,0) och (3,4) är 7.', answer: false },
      { statement: 'Två linjer med lutning 2 och -1/2 är vinkelräta.', answer: true }
    ],
    medel: [
      { statement: 'Origo är (0, 0).', answer: true },
      { statement: 'Punkten (5, 3) har x-koordinat 3.', answer: false },
      { statement: 'En horisontell linje har lutning 0.', answer: true },
      { statement: '(3, 2) ligger i kvadrant I.', answer: true },
      { statement: 'Punkten (1, 1) ligger på y = x.', answer: true },
      { statement: 'Lutningen mellan (0,0) och (2,4) är 2.', answer: true },
      { statement: 'En vertikal linje har odefinierad lutning.', answer: true },
      { statement: 'Grafen y = x² är en parabel.', answer: true },
      { statement: 'Avståndet mellan (0,0) och (3,4) är 7.', answer: false },
      { statement: 'Två linjer med lutning 2 och -1/2 är vinkelräta.', answer: true }
    ],
    svara: [
      { statement: 'Origo är (0, 0).', answer: true },
      { statement: 'Punkten (5, 3) har x-koordinat 3.', answer: false },
      { statement: 'En horisontell linje har lutning 0.', answer: true },
      { statement: '(3, 2) ligger i kvadrant I.', answer: true },
      { statement: 'Punkten (1, 1) ligger på y = x.', answer: true },
      { statement: 'Lutningen mellan (0,0) och (2,4) är 2.', answer: true },
      { statement: 'En vertikal linje har odefinierad lutning.', answer: true },
      { statement: 'Grafen y = x² är en parabel.', answer: true },
      { statement: 'Avståndet mellan (0,0) och (3,4) är 7.', answer: false },
      { statement: 'Två linjer med lutning 2 och -1/2 är vinkelräta.', answer: true }
    ]
  }
};

// restructure trueFalseBank into year-based sections with 5-item difficulties
(function restructureTF() {
  Object.keys(trueFalseBank).forEach(quiz => {
    const bank = trueFalseBank[quiz];
    // use first 5 entries for enkla, next 5 for medel, repeat enkla for svåra
    const base = bank.enkla || [];
    const enkla5 = base.slice(0, 5);
    const medel5 = base.slice(5, 10);
    const svara5 = enkla5;

    trueFalseBank[quiz] = {
      year7: { enkla: enkla5, medel: medel5, svara: svara5 },
      year8: { enkla: enkla5, medel: medel5, svara: svara5 },
      year9: { enkla: enkla5, medel: medel5, svara: svara5 }
    };
  });
})();

let currentTFQuiz = '';
let tfDifficulty = '';
let tfQuestions = [];
let tfIndex = 0;
let tfScore = 0;

// memory game state
let currentMemoryQuiz = '';
let currentMemoryYear = '';
let memoryCards = [];
let memoryFlipped = [];
let memoryMatched = new Set();

function startTrueFalse(quizname, year, difficulty) {
  currentTFQuiz = quizname;
  currentTFYear = year || '';
  tfDifficulty = difficulty || '';
  // select questions by year and difficulty
  if (
    trueFalseBank[quizname] &&
    trueFalseBank[quizname][currentTFYear] &&
    trueFalseBank[quizname][currentTFYear][tfDifficulty]
  ) {
    tfQuestions = [...trueFalseBank[quizname][currentTFYear][tfDifficulty]];
  } else {
    tfQuestions = [];
  }
  tfIndex = 0;
  tfScore = 0;
  displayTFQuestion();
}

function displayTFQuestion() {
  const contentDiv = document.getElementById('content');
  const yearLabel = currentTFYear ? ' – ' + yearNames[currentTFYear] : '';
  const diffLabel = tfDifficulty ? ' – ' + tfDifficulty.charAt(0).toUpperCase() + tfDifficulty.slice(1) : '';
  if(tfIndex < tfQuestions.length) {
    const q = tfQuestions[tfIndex];
    contentDiv.innerHTML = `
      <h2>Sant eller Falskt${yearLabel}${diffLabel} - Fråga ${tfIndex + 1}/${tfQuestions.length}</h2>
      <p>${q.statement || q.stmt}</p>
      <div style="display:flex; gap:12px; margin-top:20px;">
        <button onclick="submitTFAnswer(true)" style="padding:12px 20px; background:#00aa00; color:#fff; border:none; border-radius:6px;">Sant</button>
        <button onclick="submitTFAnswer(false)" style="padding:12px 20px; background:#dd0000; color:#fff; border:none; border-radius:6px;">Falskt</button>
      </div>
      <p style="margin-top:12px;">Poäng: ${tfScore}/${tfQuestions.length}</p>
    `;
  } else {
    // map back to övningar page
    const num = currentTFQuiz.replace(/\D/g, '');
    const yearLabel = currentTFYear ? ' – ' + yearNames[currentTFYear] : '';
    const diffLabel = tfDifficulty ? ' – ' + tfDifficulty.charAt(0).toUpperCase() + tfDifficulty.slice(1) : '';
    contentDiv.innerHTML = `
      <h2>Sant eller Falskt${yearLabel}${diffLabel} färdigt!</h2>
      <p>Du fick ${tfScore}/${tfQuestions.length} rätt.</p>
      <p>Resultat: ${(tfScore/tfQuestions.length*100).toFixed(0)}%</p>
      <div style="margin-top:20px;"><button onclick="loadContent('övningar${num}')" style="padding:10px 16px; border-radius:6px;">Tillbaka</button></div>
    `;
  }
}

function submitTFAnswer(userAnswer) {
  if(tfQuestions[tfIndex] && userAnswer === tfQuestions[tfIndex].answer) {
    tfScore++;
  }
  tfIndex++;
  displayTFQuestion();
}

function loadContent(quizname) {
  const contentDiv = document.getElementById('content');

  // QUIZ QUESTIONS - Show year selection first
  if(quizname === 'quiz1' || quizname === 'quiz2' || quizname === 'quiz3' || 
     quizname === 'quiz4' || quizname === 'quiz5' || quizname === 'quiz6' || 
     quizname === 'quiz7' || quizname === 'quiz8') {
    contentDiv.innerHTML = `
      <h2>Välj årskurs</h2>
      <div style="display: flex; gap: 20px; justify-content: center; margin: 30px 0;">
        <button onclick="selectQuizYear('${quizname}','year7')" style="padding: 15px 30px; font-size: 16px; background: #0077cc; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">År 7</button>
        <button onclick="selectQuizYear('${quizname}','year8')" style="padding: 15px 30px; font-size: 16px; background: #0077cc; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">År 8</button>
        <button onclick="selectQuizYear('${quizname}','year9')" style="padding: 15px 30px; font-size: 16px; background: #0077cc; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">År 9</button>
      </div>
    `;
  }
  
  else if (quizname.startsWith('övningar')) {
    // Map 'övningarN' -> 'quizN' and give year options
    const num = quizname.replace(/\D/g, '');
    const quizKey = 'quiz' + num;
    contentDiv.innerHTML = `
      <h2>Välj årskurs för Sant eller Falskt</h2>
      <div style="display:flex; gap:16px; justify-content:center; margin:20px 0;">
        <button onclick="selectTFYear('${quizKey}','year7')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 7</button>
        <button onclick="selectTFYear('${quizKey}','year8')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 8</button>
        <button onclick="selectTFYear('${quizKey}','year9')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 9</button>
      </div>
    `;
  }

  else if (quizname.startsWith('memory')) {
    // determine section quiz key from URL (memoryN where N irrelevant)
    const quizKey = getCurrentSectionQuizKey();
    const section = sectionNames[quizKey] || '';
    contentDiv.innerHTML = `
      <h2>${section} – välj årskurs för memory</h2>
      <div style="display:flex; gap:16px; justify-content:center; margin:20x 0;">
        <button onclick="selectMemoryYear('${quizKey}','year7')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 7</button>
        <button onclick="selectMemoryYear('${quizKey}','year8')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 8</button>
        <button onclick="selectMemoryYear('${quizKey}','year9')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">År 9</button>
      </div>
    `;
  }

  else if (quizname === 'drastreck1') {
    contentDiv.innerHTML = `
      <h2>Dra streck (Matcha uttryck)</h2>
      <p>(Här kan du bygga ett matchningsspel)</p>
    `;
  }
}

// show difficulty buttons after a year has been chosen
function selectQuizYear(quizname, year) {
  currentQuizYear = year;
  const contentDiv = document.getElementById('content');
  const yearLabel = yearNames[year] || '';
  contentDiv.innerHTML = `
    <h2>Välj svårighetsgrad (${yearLabel})</h2>
    <div style="display: flex; gap: 20px; justify-content: center; margin: 30px 0;">
      <button onclick="startQuiz('${quizname}','${year}','enkla')" style="padding: 15px 30px; background: #00aa00; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">Enkla (5 frågor)</button>
      <button onclick="startQuiz('${quizname}','${year}','medel')" style="padding: 15px 30px; background: #ff9900; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">Medel (5 frågor)</button>
      <button onclick="startQuiz('${quizname}','${year}','svara')" style="padding: 15px 30px; background: #dd0000; color: white; border: none; border-radius: 8px; cursor: pointer; transition: 0.3s;">Svåra (5 frågor)</button>
    </div>
  `;
}

function selectTFYear(quizname, year) {
  currentTFYear = year;
  const contentDiv = document.getElementById('content');
  const yearLabel = yearNames[year] || '';
  contentDiv.innerHTML = `
    <h2>Sant eller Falskt ${yearLabel}</h2>
    <div style="display:flex; gap:16px; justify-content:center; margin:20px 0;">
      <button onclick="startTrueFalse('${quizname}','${year}','enkla')" style="padding:12px 24px; background:#00aa00; color:#fff; border:none; border-radius:8px;">Enkla (5 frågor)</button>
      <button onclick="startTrueFalse('${quizname}','${year}','medel')" style="padding:12px 24px; background:#ff9900; color:#fff; border:none; border-radius:8px;">Medel (5 frågor)</button>
      <button onclick="startTrueFalse('${quizname}','${year}','svara')" style="padding:12px 24px; background:#dd0000; color:#fff; border:none; border-radius:8px;">Svåra (5 frågor)</button>
    </div>
  `;
}

function selectMemoryYear(quizname, year) {
  currentMemoryYear = year;
  currentMemoryQuiz = quizname;
  const contentDiv = document.getElementById('content');
  const yearLabel = yearNames[year] || '';
  const section = sectionNames[quizname] || '';
  contentDiv.innerHTML = `
    <h2>Memory ${section} ${yearLabel}</h2>
    <div style="display:flex; gap:16px; justify-content:center; margin:20px 0;">
      <button onclick="startMemory('${quizname}','${year}')" style="padding:12px 24px; background:#0077cc; color:#fff; border:none; border-radius:8px;">Starta spel</button>
    </div>
  `;
}

// shuffle helper
function shuffleArray(arr) {
  for(let i = arr.length -1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
}

function startMemory(quizname, year) {
  currentMemoryQuiz = quizname;
  currentMemoryYear = year;
  let pairs = memoryData[quizname] && memoryData[quizname][year] ? memoryData[quizname][year] : [];
  const contentDiv = document.getElementById('content');
  if(pairs.length === 0) {
    contentDiv.innerHTML = '<p>Inga minnesspelsdata finns för denna sektion.</p>';
    return;
  }
  // limit to 10 pairs (20 cards) so layout is exactly 5×4
  if(pairs.length > 10) {
    pairs = pairs.slice(0, 10);
  }
  memoryCards = [];
  pairs.forEach((p,i) => {
    memoryCards.push({text:p.q, pair:i});
    memoryCards.push({text:p.a, pair:i});
  });
  shuffleArray(memoryCards);
  memoryFlipped = [];
  memoryMatched = new Set();
  renderMemoryBoard();
}

function renderMemoryBoard() {
  const contentDiv = document.getElementById('content');
  const section = sectionNames[currentMemoryQuiz] || '';
  const yearLabel = yearNames[currentMemoryYear] || '';
  let html = `<h2>Memoryspel ${section} ${yearLabel}</h2>`;
  html += `<div id="memory-board">`;
  memoryCards.forEach((card, idx) => {
    let display = '';
    let classes = 'memory-card';
    if(memoryMatched.has(idx)) {
      display = card.text;
      classes += ' matched';
    } else if(memoryFlipped.includes(idx)) {
      display = card.text;
      classes += ' flipped';
    }
    html += `<div class="${classes}" onclick="flipCard(${idx})">${display}</div>`;
  });
  html += `</div>`;
  contentDiv.innerHTML = html;
}

function flipCard(idx) {
  if(memoryMatched.has(idx) || memoryFlipped.includes(idx)) return;
  memoryFlipped.push(idx);
  renderMemoryBoard();
  if(memoryFlipped.length === 2) {
    const [i,j] = memoryFlipped;
    if(memoryCards[i].pair === memoryCards[j].pair) {
      memoryMatched.add(i);
      memoryMatched.add(j);
      setTimeout(() => { memoryFlipped = []; renderMemoryBoard(); checkMemoryWin(); }, 500);
    } else {
      setTimeout(() => { memoryFlipped = []; renderMemoryBoard(); }, 1000);
    }
  }
}

function checkMemoryWin() {
  if(memoryMatched.size === memoryCards.length) {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML += '<p>Du klarade alla par!</p>';
    contentDiv.innerHTML += `<button onclick="selectMemoryYear('${currentMemoryQuiz}','${currentMemoryYear}')" style="padding:12px 24px; margin-top:10px; background:#0077cc; color:#fff; border:none; border-radius:8px;">Spela igen</button>`;
  }
}

function displayQuizQuestion(contentDiv) {
  if(currentQuestion < quizQuestions.length) {
    const q = quizQuestions[currentQuestion];
    let buttonsHTML = '';
    q.options.forEach((option, index) => {
      buttonsHTML += `<button onclick="checkQuizAnswer(${index}, ${q.correct})">${option}</button>`;
    });
    
    const difficultyLabel = currentDifficulty === 'enkla' ? 'Enkla' : currentDifficulty === 'medel' ? 'Medel' : 'Svåra';
    const yearLabel = yearNames[currentQuizYear] ? yearNames[currentQuizYear] + ' – ' : '';
    
    contentDiv.innerHTML = `
      <h2>Quiz ${yearLabel}${difficultyLabel} - Fråga ${currentQuestion + 1}/${quizQuestions.length}</h2>
      <p>${q.question}</p>
      ${buttonsHTML}
      <p>Poäng: ${score}/${quizQuestions.length}</p>
    `;
  } else {
    const difficultyLabel = currentDifficulty === 'enkla' ? 'Enkla' : currentDifficulty === 'medel' ? 'Medel' : 'Svåra';
    const yearLabel = yearNames[currentQuizYear] ? yearNames[currentQuizYear] + ' – ' : '';
    contentDiv.innerHTML = `
      <h2>Quiz ${yearLabel}${difficultyLabel} färdigt!</h2>
      <p>Du fick ${score}/${quizQuestions.length} rätt!</p>
      <p>Resultat: ${(score/quizQuestions.length*100).toFixed(0)}%</p>
    `;
  }
}

function startQuiz(quizname, year, difficulty) {
  currentQuestion = 0;
  score = 0;
  currentQuizYear = year;
  currentDifficulty = difficulty;
  // pick the right set from nested years
  if (quizzes[quizname] && quizzes[quizname][year] && quizzes[quizname][year][difficulty]) {
    quizQuestions = quizzes[quizname][year][difficulty];
  } else {
    quizQuestions = [];
  }
  const contentDiv = document.getElementById('content');
  displayQuizQuestion(contentDiv);
}

function checkQuizAnswer(userAnswer, correctAnswer) {
  if(userAnswer === correctAnswer) {
    score++;
  }
  currentQuestion++;
  const contentDiv = document.getElementById('content');
  displayQuizQuestion(contentDiv);
}

function checkTrueFalse(userAnswer, correctAnswer, button) {
  if(userAnswer === correctAnswer) {
    button.style.background = 'green';
    alert('Rätt!');
  } else {
    button.style.background = 'red';
    alert('Fel!');
  }
}

function checkAnswer(userAnswer, correctAnswer) {
  if(userAnswer === correctAnswer) {
    alert('Rätt!');
  } else {
    alert('Fel, försök igen');
  }
}