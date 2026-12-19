export const puzzles = [
  {
    id: 'tornet-kommer',
    title: 'Tornet kommer!',
    level: 'Enkel',
    fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
    setup: 'Vit: kung på g1 och torn på a1. Svart: kung på g8 och bönder på f7, g7 och h7.',
    hint: 'Svarta bönder blockerar kungen. Vilken ruta på åttonde raden kan ditt torn kontrollera?',
    solution: {
      from: 'a1',
      to: 'a8',
      san: 'Ra8#',
      text: 'Dra tornet från a1 till a8.',
      explanation: 'Tornet ger matt längs åttonde raden. Svarta bönder blockerar kungens flyktvägar.'
    },
    fact: 'Ett torn kontrollerar hela sin rad och sin linje.'
  },
  {
    id: 'drottningens-skydd',
    title: 'Drottningens skydd',
    level: 'Enkel',
    fen: '7k/8/5KQ1/8/8/8/8/8 w - - 0 1',
    setup: 'Vit: kung på f6 och drottning på g6. Svart: kung på h8.',
    hint: 'Drottningen vill komma nära kungen. Din egen kung kan skydda henne!',
    solution: {
      from: 'g6',
      to: 'g7',
      san: 'Qg7#',
      text: 'Dra drottningen från g6 till g7.',
      explanation: 'Drottningen ger matt och kungen på f6 skyddar henne. Svarta kungen har inga säkra rutor.'
    },
    fact: 'En pjäs kan skydda en annan så att kungen inte får ta den.'
  },
  {
    id: 'spegelvänt-tornmatt',
    title: 'Spegelvänt tornmatt',
    level: 'Medel',
    fen: 'k7/pp6/8/8/8/8/8/6KR w - - 0 1',
    setup: 'Vit: kung på g1 och torn på h1. Svart: kung på a8 och bönder på a7 och b7.',
    hint: 'Det här pusslet är spegelvänt. Vilken ruta på åttonde raden kan tornet nå?',
    solution: {
      from: 'h1',
      to: 'h8',
      san: 'Rh8#',
      text: 'Dra tornet från h1 till h8.',
      explanation: 'Tornet ger matt längs åttonde raden. Svarta bönder och tornets kontroll tar bort alla flyktvägar.'
    },
    fact: 'Samma idé kan fungera på båda sidorna av brädet.'
  },
  {
    id: 'dammat-i-hornet',
    title: 'Dammat i hörnet',
    level: 'Medel',
    fen: 'k7/8/1QK5/8/8/8/8/8 w - - 0 1',
    setup: 'Vit: kung på c6 och drottning på b6. Svart: kung på a8.',
    hint: 'Hörnet är trångt. Hitta en ruta där drottningen både ger schack och skyddas.',
    solution: {
      from: 'b6',
      to: 'b7',
      san: 'Qb7#',
      text: 'Dra drottningen från b6 till b7.',
      explanation: 'Drottningen ger matt diagonalt. Kungen på c6 skyddar drottningen och svarta kungen kan inte fly.'
    },
    fact: 'Drottningen kombinerar tornets och löparens rörelser.'
  }
];
