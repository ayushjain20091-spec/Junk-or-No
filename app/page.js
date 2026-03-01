'use client';

import { useMemo, useState } from 'react';

const junkKeywords = [
  'candy',
  'chips',
  'fries',
  'fried',
  'cake',
  'cookie',
  'cookies',
  'soda',
  'cola',
  'ice cream',
  'burger',
  'hotdog',
  'pizza',
  'donut',
  'doughnut',
  'milkshake'
];

const healthyKeywords = [
  'apple',
  'banana',
  'orange',
  'broccoli',
  'carrot',
  'salad',
  'oats',
  'oatmeal',
  'lentils',
  'beans',
  'egg',
  'eggs',
  'fish',
  'chicken breast',
  'brown rice',
  'yogurt',
  'nuts'
];

function checkFoodType(foodName) {
  const normalized = foodName.toLowerCase().trim();

  if (!normalized) {
    return {
      label: 'Type a food item to get started.',
      tone: 'neutral'
    };
  }

  if (junkKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      label: 'Likely junk food. Try eating this less often.',
      tone: 'junk'
    };
  }

  if (healthyKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      label: 'Looks like a healthier choice. Great pick!',
      tone: 'healthy'
    };
  }

  return {
    label: 'Not sure. Check ingredients and portion size for a better answer.',
    tone: 'unknown'
  };
}

export default function HomePage() {
  const [foodInput, setFoodInput] = useState('');
  const result = useMemo(() => checkFoodType(foodInput), [foodInput]);

  const resultStyles = {
    neutral: 'bg-slate-100 border-slate-300 text-slate-700',
    junk: 'bg-rose-100 border-rose-300 text-rose-700',
    healthy: 'bg-emerald-100 border-emerald-300 text-emerald-700',
    unknown: 'bg-amber-100 border-amber-300 text-amber-700'
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center p-6">
      <section className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Junk or No</h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Beginner-friendly food checker: type any food and we will guess if it is junk food.
        </p>

        <label htmlFor="food-input" className="mt-6 block text-sm font-medium text-slate-800">
          Food item
        </label>
        <input
          id="food-input"
          type="text"
          value={foodInput}
          onChange={(event) => setFoodInput(event.target.value)}
          placeholder="Example: fries, apple, chicken salad"
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-blue-500 transition focus:ring"
        />

        <div className={`mt-6 rounded-xl border p-4 text-sm sm:text-base ${resultStyles[result.tone]}`}>
          {result.label}
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <p className="font-semibold text-slate-800">How this works:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>We compare your text with common junk and healthy food keywords.</li>
            <li>This is a simple helper, not medical advice.</li>
            <li>For mixed meals, read labels and balance portions.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
