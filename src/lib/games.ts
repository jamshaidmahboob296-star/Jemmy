export type SlotSymbol = "cherry" | "lemon" | "orange" | "plum" | "bell" | "bar" | "seven" | "diamond";

const SLOT_SYMBOLS: SlotSymbol[] = ["cherry", "lemon", "orange", "plum", "bell", "bar", "seven", "diamond"];

const SLOT_MULTIPLIERS: Record<SlotSymbol, number> = {
  cherry: 2,
  lemon: 3,
  orange: 4,
  plum: 5,
  bell: 10,
  bar: 20,
  seven: 50,
  diamond: 100,
};

export function spinSlots(): { reels: SlotSymbol[][]; multiplier: number } {
  const reels: SlotSymbol[][] = [];
  for (let i = 0; i < 3; i++) {
    const reel: SlotSymbol[] = [];
    for (let j = 0; j < 3; j++) {
      reel.push(SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)]);
    }
    reels.push(reel);
  }

  const middleRow = [reels[0][1], reels[1][1], reels[2][1]];
  if (middleRow[0] === middleRow[1] && middleRow[1] === middleRow[2]) {
    return { reels, multiplier: SLOT_MULTIPLIERS[middleRow[0]] };
  }
  if (middleRow[0] === middleRow[1] || middleRow[1] === middleRow[2]) {
    return { reels, multiplier: 1.5 };
  }
  return { reels, multiplier: 0 };
}

export type RouletteColor = "red" | "black" | "green";

const ROULETTE_NUMBERS: { number: number; color: RouletteColor }[] = [
  { number: 0, color: "green" },
  ...Array.from({ length: 36 }, (_, i) => ({
    number: i + 1,
    color: (i % 2 === 0 ? "red" : "black") as RouletteColor,
  })),
];

export interface RouletteBet {
  type: "number" | "color" | "even_odd" | "half";
  value: string;
}

export function spinRoulette(bet: RouletteBet): { number: number; color: RouletteColor; multiplier: number } {
  const result = ROULETTE_NUMBERS[Math.floor(Math.random() * ROULETTE_NUMBERS.length)];

  let multiplier = 0;
  switch (bet.type) {
    case "number":
      if (result.number === parseInt(bet.value)) multiplier = 35;
      break;
    case "color":
      if (result.color === bet.value) multiplier = 2;
      break;
    case "even_odd":
      if (result.number !== 0) {
        const isEven = result.number % 2 === 0;
        if ((bet.value === "even" && isEven) || (bet.value === "odd" && !isEven)) multiplier = 2;
      }
      break;
    case "half":
      if (result.number !== 0) {
        const isFirstHalf = result.number <= 18;
        if ((bet.value === "1-18" && isFirstHalf) || (bet.value === "19-36" && !isFirstHalf)) multiplier = 2;
      }
      break;
  }

  return { ...result, multiplier };
}

export type Card = { suit: string; value: string; numericValue: number };

function createDeck(): Card[] {
  const suits = ["hearts", "diamonds", "clubs", "spades"];
  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  const deck: Card[] = [];
  for (const suit of suits) {
    for (const value of values) {
      let numericValue = parseInt(value);
      if (value === "J" || value === "Q" || value === "K") numericValue = 10;
      if (value === "A") numericValue = 11;
      deck.push({ suit, value, numericValue });
    }
  }
  return deck;
}

function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function calculateHandValue(hand: Card[]): number {
  let value = hand.reduce((sum, card) => sum + card.numericValue, 0);
  let aces = hand.filter((card) => card.value === "A").length;
  while (value > 21 && aces > 0) {
    value -= 10;
    aces--;
  }
  return value;
}

export interface BlackjackResult {
  playerHand: Card[];
  dealerHand: Card[];
  playerValue: number;
  dealerValue: number;
  result: "win" | "lose" | "push" | "blackjack";
  multiplier: number;
}

export function playBlackjack(): BlackjackResult {
  const deck = shuffleDeck(createDeck());
  const playerHand = [deck[0], deck[2]];
  const dealerHand = [deck[1], deck[3]];
  let deckIndex = 4;

  let playerValue = calculateHandValue(playerHand);

  if (playerValue === 21) {
    const dealerValue = calculateHandValue(dealerHand);
    if (dealerValue === 21) {
      return { playerHand, dealerHand, playerValue, dealerValue, result: "push", multiplier: 1 };
    }
    return { playerHand, dealerHand, playerValue, dealerValue, result: "blackjack", multiplier: 2.5 };
  }

  while (playerValue < 17) {
    playerHand.push(deck[deckIndex++]);
    playerValue = calculateHandValue(playerHand);
  }

  if (playerValue > 21) {
    return {
      playerHand,
      dealerHand,
      playerValue,
      dealerValue: calculateHandValue(dealerHand),
      result: "lose",
      multiplier: 0,
    };
  }

  let dealerValue = calculateHandValue(dealerHand);
  while (dealerValue < 17) {
    dealerHand.push(deck[deckIndex++]);
    dealerValue = calculateHandValue(dealerHand);
  }

  if (dealerValue > 21 || playerValue > dealerValue) {
    return { playerHand, dealerHand, playerValue, dealerValue, result: "win", multiplier: 2 };
  }
  if (playerValue === dealerValue) {
    return { playerHand, dealerHand, playerValue, dealerValue, result: "push", multiplier: 1 };
  }
  return { playerHand, dealerHand, playerValue, dealerValue, result: "lose", multiplier: 0 };
}

export function rollDice(target: "over" | "under", threshold: number): { roll: number; multiplier: number } {
  const roll = Math.floor(Math.random() * 100) + 1;
  let won = false;
  if (target === "over" && roll > threshold) won = true;
  if (target === "under" && roll < threshold) won = true;

  const probability = target === "over" ? (100 - threshold) / 100 : (threshold - 1) / 100;
  const multiplier = won ? parseFloat((0.96 / probability).toFixed(4)) : 0;

  return { roll, multiplier };
}
