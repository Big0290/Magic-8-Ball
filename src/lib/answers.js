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
  ]
};

let usedAnswers = [];

export function getRandomAnswer() {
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
