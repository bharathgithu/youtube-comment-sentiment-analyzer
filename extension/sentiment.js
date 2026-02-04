const positiveWords = ["good", "great", "awesome", "love", "excellent"];
const negativeWords = ["bad", "worst", "terrible", "hate", "poor"];

function getSentiment(text) {
  let score = 0;
  const words = text.toLowerCase().split(/\s+/);

  words.forEach(word => {
    if (positiveWords.includes(word)) score++;
    if (negativeWords.includes(word)) score--;
  });

  if (score > 0) return "Positive";
  if (score < 0) return "Negative";
  return "Neutral";
}
