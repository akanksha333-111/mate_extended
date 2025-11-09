// Astrology utility functions for Mate dating app

export type ZodiacSign = 
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' 
  | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio' 
  | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export type Element = 'Fire' | 'Earth' | 'Air' | 'Water';
export type Modality = 'Cardinal' | 'Fixed' | 'Mutable';

export interface ZodiacInfo {
  sign: ZodiacSign;
  element: Element;
  modality: Modality;
  planet: string;
  emoji: string;
  traits: string[];
  dates: string;
}

export const zodiacData: Record<ZodiacSign, ZodiacInfo> = {
  Aries: {
    sign: 'Aries',
    element: 'Fire',
    modality: 'Cardinal',
    planet: 'Mars',
    emoji: '♈',
    traits: ['Passionate', 'Confident', 'Adventurous', 'Independent'],
    dates: 'March 21 - April 19',
  },
  Taurus: {
    sign: 'Taurus',
    element: 'Earth',
    modality: 'Fixed',
    planet: 'Venus',
    emoji: '♉',
    traits: ['Loyal', 'Patient', 'Reliable', 'Sensual'],
    dates: 'April 20 - May 20',
  },
  Gemini: {
    sign: 'Gemini',
    element: 'Air',
    modality: 'Mutable',
    planet: 'Mercury',
    emoji: '♊',
    traits: ['Curious', 'Witty', 'Social', 'Adaptable'],
    dates: 'May 21 - June 20',
  },
  Cancer: {
    sign: 'Cancer',
    element: 'Water',
    modality: 'Cardinal',
    planet: 'Moon',
    emoji: '♋',
    traits: ['Nurturing', 'Intuitive', 'Emotional', 'Protective'],
    dates: 'June 21 - July 22',
  },
  Leo: {
    sign: 'Leo',
    element: 'Fire',
    modality: 'Fixed',
    planet: 'Sun',
    emoji: '♌',
    traits: ['Charismatic', 'Generous', 'Creative', 'Confident'],
    dates: 'July 23 - August 22',
  },
  Virgo: {
    sign: 'Virgo',
    element: 'Earth',
    modality: 'Mutable',
    planet: 'Mercury',
    emoji: '♍',
    traits: ['Analytical', 'Practical', 'Kind', 'Hardworking'],
    dates: 'August 23 - September 22',
  },
  Libra: {
    sign: 'Libra',
    element: 'Air',
    modality: 'Cardinal',
    planet: 'Venus',
    emoji: '♎',
    traits: ['Balanced', 'Diplomatic', 'Charming', 'Fair'],
    dates: 'September 23 - October 22',
  },
  Scorpio: {
    sign: 'Scorpio',
    element: 'Water',
    modality: 'Fixed',
    planet: 'Pluto',
    emoji: '♏',
    traits: ['Intense', 'Passionate', 'Mysterious', 'Loyal'],
    dates: 'October 23 - November 21',
  },
  Sagittarius: {
    sign: 'Sagittarius',
    element: 'Fire',
    modality: 'Mutable',
    planet: 'Jupiter',
    emoji: '♐',
    traits: ['Optimistic', 'Adventurous', 'Honest', 'Philosophical'],
    dates: 'November 22 - December 21',
  },
  Capricorn: {
    sign: 'Capricorn',
    element: 'Earth',
    modality: 'Cardinal',
    planet: 'Saturn',
    emoji: '♑',
    traits: ['Ambitious', 'Disciplined', 'Responsible', 'Patient'],
    dates: 'December 22 - January 19',
  },
  Aquarius: {
    sign: 'Aquarius',
    element: 'Air',
    modality: 'Fixed',
    planet: 'Uranus',
    emoji: '♒',
    traits: ['Innovative', 'Independent', 'Humanitarian', 'Original'],
    dates: 'January 20 - February 18',
  },
  Pisces: {
    sign: 'Pisces',
    element: 'Water',
    modality: 'Mutable',
    planet: 'Neptune',
    emoji: '♓',
    traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle'],
    dates: 'February 19 - March 20',
  },
};

export function getZodiacSign(birthdate: string | Date): ZodiacSign {
  const date = typeof birthdate === 'string' ? new Date(birthdate) : birthdate;
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

export interface CompatibilityResult {
  score: number;
  rating: 'Excellent' | 'Great' | 'Good' | 'Fair' | 'Challenging';
  description: string;
  strengths: string[];
  challenges: string[];
  advice: string;
}

export function calculateCompatibility(sign1: ZodiacSign, sign2: ZodiacSign): CompatibilityResult {
  const info1 = zodiacData[sign1];
  const info2 = zodiacData[sign2];

  // Base compatibility based on elements
  let score = 50;
  const strengths: string[] = [];
  const challenges: string[] = [];

  // Same element - natural understanding
  if (info1.element === info2.element) {
    score += 25;
    strengths.push(`Both ${info1.element} signs - natural understanding and shared values`);
  }

  // Compatible elements
  if (
    (info1.element === 'Fire' && info2.element === 'Air') ||
    (info1.element === 'Air' && info2.element === 'Fire')
  ) {
    score += 20;
    strengths.push('Fire and Air fuel each other - exciting and dynamic connection');
  }

  if (
    (info1.element === 'Earth' && info2.element === 'Water') ||
    (info1.element === 'Water' && info2.element === 'Earth')
  ) {
    score += 20;
    strengths.push('Earth and Water nourish each other - stable and nurturing bond');
  }

  // Opposite elements can be challenging but magnetic
  if (
    (info1.element === 'Fire' && info2.element === 'Water') ||
    (info1.element === 'Water' && info2.element === 'Fire')
  ) {
    score += 5;
    challenges.push('Fire and Water can clash - need balance and understanding');
    strengths.push('Opposite elements create magnetic attraction');
  }

  if (
    (info1.element === 'Earth' && info2.element === 'Air') ||
    (info1.element === 'Air' && info2.element === 'Earth')
  ) {
    score += 5;
    challenges.push('Different approaches to life - Earth grounds Air, Air liberates Earth');
  }

  // Modality compatibility
  if (info1.modality === info2.modality) {
    if (info1.modality === 'Fixed') {
      score += 10;
      strengths.push('Both Fixed signs - loyal and committed');
      challenges.push('Both can be stubborn - compromise is key');
    } else if (info1.modality === 'Cardinal') {
      score += 10;
      strengths.push('Both Cardinal signs - ambitious and action-oriented');
    } else {
      score += 10;
      strengths.push('Both Mutable signs - adaptable and flexible');
    }
  }

  // Special combinations
  const specialPairs: Record<string, { score: number; note: string }> = {
    'Aries-Leo': { score: 95, note: 'Fiery passion and mutual admiration' },
    'Aries-Sagittarius': { score: 93, note: 'Adventure buddies with endless enthusiasm' },
    'Taurus-Virgo': { score: 90, note: 'Practical and sensual connection' },
    'Taurus-Capricorn': { score: 92, note: 'Building a solid foundation together' },
    'Gemini-Libra': { score: 92, note: 'Intellectual and social harmony' },
    'Gemini-Aquarius': { score: 90, note: 'Mental stimulation and freedom' },
    'Cancer-Scorpio': { score: 95, note: 'Deep emotional and intuitive bond' },
    'Cancer-Pisces': { score: 93, note: 'Compassionate and nurturing love' },
    'Leo-Sagittarius': { score: 90, note: 'Fun-loving and optimistic duo' },
    'Virgo-Capricorn': { score: 92, note: 'Grounded and goal-oriented partnership' },
    'Libra-Aquarius': { score: 90, note: 'Harmonious and progressive relationship' },
    'Scorpio-Pisces': { score: 92, note: 'Intense and mystical connection' },
  };

  const pairKey1 = `${sign1}-${sign2}`;
  const pairKey2 = `${sign2}-${sign1}`;

  if (specialPairs[pairKey1]) {
    score = specialPairs[pairKey1].score;
    strengths.push(specialPairs[pairKey1].note);
  } else if (specialPairs[pairKey2]) {
    score = specialPairs[pairKey2].score;
    strengths.push(specialPairs[pairKey2].note);
  }

  // Ensure score is between 0-100
  score = Math.min(100, Math.max(0, score));

  // Determine rating
  let rating: CompatibilityResult['rating'];
  if (score >= 85) rating = 'Excellent';
  else if (score >= 70) rating = 'Great';
  else if (score >= 55) rating = 'Good';
  else if (score >= 40) rating = 'Fair';
  else rating = 'Challenging';

  // Generate description
  const descriptions = {
    Excellent: 'You two are cosmically aligned! This pairing has incredible potential for a deep and lasting connection.',
    Great: 'A wonderful match with natural chemistry and mutual understanding.',
    Good: 'A positive connection with room to grow together.',
    Fair: 'Requires effort and understanding, but can work with commitment.',
    Challenging: 'This pairing faces obstacles, but opposites can attract with patience.',
  };

  // Generate advice
  const advice = `Focus on your shared ${info1.element === info2.element ? info1.element + ' element energy' : 'complementary qualities'} and communicate openly about your differences. ${info1.sign} brings ${info1.traits[0].toLowerCase()} energy while ${info2.sign} offers ${info2.traits[0].toLowerCase()} qualities.`;

  return {
    score,
    rating,
    description: descriptions[rating],
    strengths: strengths.length > 0 ? strengths : ['Every relationship is unique and can flourish with effort'],
    challenges: challenges.length > 0 ? challenges : ['Open communication will help navigate differences'],
    advice,
  };
}

export function getMoonSign(birthdate: string, birthTime?: string): ZodiacSign {
  // Simplified moon sign calculation - in real app would need full ephemeris
  // For demo, we'll offset from sun sign
  const sunSign = getZodiacSign(birthdate);
  const signs = Object.keys(zodiacData) as ZodiacSign[];
  const index = signs.indexOf(sunSign);
  // Simple offset based on birth time or default
  const offset = birthTime ? parseInt(birthTime.split(':')[0]) % 12 : 4;
  return signs[(index + offset) % 12];
}

export function getRisingSign(birthdate: string, birthTime?: string, location?: string): ZodiacSign {
  // Simplified rising sign calculation - in real app would need birth location and time
  // For demo, we'll offset from sun sign differently
  const sunSign = getZodiacSign(birthdate);
  const signs = Object.keys(zodiacData) as ZodiacSign[];
  const index = signs.indexOf(sunSign);
  // Simple offset
  const offset = birthTime ? (parseInt(birthTime.split(':')[0]) + 6) % 12 : 2;
  return signs[(index + offset) % 12];
}

export interface BirthChart {
  sun: ZodiacSign;
  moon: ZodiacSign;
  rising: ZodiacSign;
  venus?: ZodiacSign;
  mars?: ZodiacSign;
}

export function generateBirthChart(birthdate: string, birthTime?: string, location?: string): BirthChart {
  const sun = getZodiacSign(birthdate);
  const moon = getMoonSign(birthdate, birthTime);
  const rising = getRisingSign(birthdate, birthTime, location);

  return {
    sun,
    moon,
    rising,
  };
}

export function getElementEmoji(element: Element): string {
  const emojis = {
    Fire: '🔥',
    Earth: '🌍',
    Air: '💨',
    Water: '💧',
  };
  return emojis[element];
}

export function getCompatibilityColor(score: number): string {
  if (score >= 85) return 'from-green-500 to-emerald-500';
  if (score >= 70) return 'from-blue-500 to-cyan-500';
  if (score >= 55) return 'from-purple-500 to-pink-500';
  if (score >= 40) return 'from-yellow-500 to-orange-500';
  return 'from-orange-500 to-red-500';
}
