export const ANSWERS = {
  positive: [
    'It is certain',
    'Without a doubt',
    'Yes — definitely',
    'You may rely on it',
    'As I see it, yes',
    'Most likely',
    'Outlook good',
    'Signs point to yes'
  ],
  neutral: [
    'Reply hazy, try again',
    'Ask again later',
    'Cannot predict now',
    'Better not tell you now',
    'Concentrate and ask again'
  ],
  negative: [
    "Don't count on it",
    'My reply is no',
    'My sources say no',
    'Outlook not so good',
    'Very doubtful'
  ],
  // Easter eggs - rare special answers (1% chance each)
  easterEggs: [
    '🎱 You found me!',
    '✨ Magic is real',
    '🔮 I see greatness',
    '🎉 Today is special',
    '🌟 Believe in yourself',
    '💫 The universe smiles',
    '🎯 Bulls-eye!',
    '🚀 To the moon!'
  ]
};

let usedAnswers = [];

// Daily fortune - changes once per day
export function getDailyFortune() {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('dailyFortune');
  
  if (stored) {
    const { date, fortune } = JSON.parse(stored);
    if (date === today) {
      return fortune;
    }
  }
  
  // Generate new daily fortune
  const allAnswers = [...ANSWERS.positive, ...ANSWERS.neutral, ...ANSWERS.negative];
  const dailyFortune = allAnswers[Math.floor(Math.random() * allAnswers.length)];
  
  localStorage.setItem('dailyFortune', JSON.stringify({
    date: today,
    fortune: dailyFortune
  }));
  
  return dailyFortune;
}

export function getRandomAnswer() {
  // 2% chance for easter egg
  if (Math.random() < 0.02) {
    const easterEgg = ANSWERS.easterEggs[Math.floor(Math.random() * ANSWERS.easterEggs.length)];
    return easterEgg;
  }
  
  const allAnswers = [...ANSWERS.positive, ...ANSWERS.neutral, ...ANSWERS.negative];
  
  // Reset if all answers have been used
  if (usedAnswers.length >= allAnswers.length) {
    usedAnswers = [];
  }
  
  // Get available answers
  const availableAnswers = allAnswers.filter(answer => !usedAnswers.includes(answer));
  
  // Pick random answer
  const randomIndex = Math.floor(Math.random() * availableAnswers.length);
  const selectedAnswer = availableAnswers[randomIndex];
  
  usedAnswers.push(selectedAnswer);
  
  return selectedAnswer;
}
