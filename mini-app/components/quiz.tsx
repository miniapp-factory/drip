"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

interface Question {
  text: string;
  options: { label: string; animal: Animal }[];
}

const questions: Question[] = [
  {
    text: "What is your favorite type of activity?",
    options: [
      { label: "Playing with toys", animal: "cat" },
      { label: "Running outdoors", animal: "dog" },
      { label: "Exploring forests", animal: "fox" },
      { label: "Nibbling on seeds", animal: "hamster" },
      { label: "Galloping in fields", animal: "horse" },
    ],
  },
  {
    text: "How do you prefer to spend a weekend?",
    options: [
      { label: "Cuddling on the couch", animal: "cat" },
      { label: "Going for a hike", animal: "dog" },
      { label: "Hunting for berries", animal: "fox" },
      { label: "Building a nest", animal: "hamster" },
      { label: "Riding a bike", animal: "horse" },
    ],
  },
  {
    text: "What’s your ideal environment?",
    options: [
      { label: "A cozy home", animal: "cat" },
      { label: "A big backyard", animal: "dog" },
      { label: "A dense forest", animal: "fox" },
      { label: "A small cage", animal: "hamster" },
      { label: "An open pasture", animal: "horse" },
    ],
  },
  {
    text: "Which trait describes you best?",
    options: [
      { label: "Independent", animal: "cat" },
      { label: "Loyal", animal: "dog" },
      { label: "Curious", animal: "fox" },
      { label: "Energetic", animal: "hamster" },
      { label: "Graceful", animal: "horse" },
    ],
  },
  {
    text: "What’s your favorite snack?",
    options: [
      { label: "Fish", animal: "cat" },
      { label: "Bones", animal: "dog" },
      { label: "Insects", animal: "fox" },
      { label: "Seeds", animal: "hamster" },
      { label: "Hay", animal: "horse" },
    ],
  },
];

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<Animal, number>>({
    cat: 0,
    dog: 0,
    fox: 0,
    hamster: 0,
    horse: 0,
  });
  const [result, setResult] = useState<Animal | null>(null);

  const handleAnswer = (animal: Animal) => {
    setScores((prev) => ({ ...prev, [animal]: prev[animal] + 1 }));
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const max = Math.max(...Object.values(scores));
      const topAnimals = Object.entries(scores)
        .filter(([, v]) => v === max)
        .map(([k]) => k as Animal);
      setResult(topAnimals[0]); // pick first in case of tie
    }
  };

  const reset = () => {
    setCurrent(0);
    setScores({
      cat: 0,
      dog: 0,
      fox: 0,
      hamster: 0,
      horse: 0,
    });
    setResult(null);
  };

  if (result) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">You are a {result}!</h2>
        </CardHeader>
        <CardContent>
          <img
            src={`/${result}.png`}
            alt={result}
            width={512}
            height={512}
            className="mx-auto"
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Share text={`I am a ${result}! ${url}`} />
          <Button variant="outline" onClick={reset}>
            Retake Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  const currentQuestion = questions[current];
  const shuffledOptions = shuffle(currentQuestion.options);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h2 className="text-xl font-semibold">
          Question {current + 1} of {questions.length}
        </h2>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{currentQuestion.text}</p>
        {shuffledOptions.map((opt, idx) => (
          <Button
            key={idx}
            variant="outline"
            className="w-full mb-2"
            onClick={() => handleAnswer(opt.animal)}
          >
            {opt.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
