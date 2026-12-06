import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { HEM_HEN_HUN_EXERCISES } from '../../data/hemHenHun';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import type { HemHenHunExercise } from '../../types';

const QUIZ_SIZE = 10;
const XP_PER_CORRECT = 5;
const OPTIONS: HemHenHunExercise['correct'][] = ['hem', 'hen', 'hun'];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function HemHenHunQuiz() {
  const { addXp } = useApp();
  const [questions, setQuestions] = useState<HemHenHunExercise[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  function startQuiz() {
    setQuestions(shuffle(HEM_HEN_HUN_EXERCISES).slice(0, QUIZ_SIZE));
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  useEffect(startQuiz, []);

  const current = questions[index];
  const finished = questions.length > 0 && index >= questions.length;

  function handleAnswer(choice: string) {
    if (selected) return;
    setSelected(choice);
    if (choice === current.correct) {
      setScore(s => s + 1);
      addXp(XP_PER_CORRECT);
    }
  }

  function handleNext() {
    setSelected(null);
    setIndex(i => i + 1);
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <Card className="max-w-md mx-auto p-8 text-center space-y-4">
        <span className="text-4xl">{pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪'}</span>
        <h2 className="font-serif text-2xl font-semibold text-[#1B1A17]">Quiz complete!</h2>
        <p className="text-lg font-semibold text-[#6B6860]">
          You got <span className="text-[#5F7256]">{score}</span> / {questions.length} correct
        </p>
        <Badge color={pct >= 80 ? 'green' : pct >= 50 ? 'orange' : 'red'}>{pct}%</Badge>
        <Button onClick={startQuiz} fullWidth>Play again</Button>
      </Card>
    );
  }

  if (!current) return null;

  const [before, after] = current.sentence.split('___');
  const blankColor = selected ? (selected === current.correct ? '#5F7256' : '#954A40') : '#9B8AA8';

  return (
    <div className="max-w-md mx-auto space-y-4">
      <div className="flex items-center justify-between text-sm font-semibold text-[#6B6860]">
        <span>Question {index + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>
      <ProgressBar value={index} max={questions.length} color="#9B8AA8" />

      <Card className="p-8 text-center space-y-6">
        <p className="text-xs font-semibold text-[#6B6860] uppercase tracking-widest">Fill in the blank</p>
        <p className="font-serif text-xl font-semibold text-[#1B1A17] leading-relaxed">
          {before}
          <span className="inline-block px-2 border-b-2 font-semibold" style={{ color: blankColor, borderColor: blankColor }}>
            {selected ?? '_____'}
          </span>
          {after}
        </p>

        <div className="grid grid-cols-3 gap-3">
          {OPTIONS.map(choice => {
            const isCorrect = choice === current.correct;
            const isSelected = selected === choice;
            let style = 'bg-white border-[#E3DFD4] text-[#1B1A17] hover:bg-[#F1EDE4]';
            if (selected) {
              if (isCorrect) style = 'bg-[#E3E8DC] border-[#7A8F6E] text-[#5F7256]';
              else if (isSelected) style = 'bg-[#F1DEDA] border-[#B85C4F] text-[#954A40]';
              else style = 'bg-white border-[#E3DFD4] text-[#C0BCB2]';
            }
            return (
              <button
                key={choice}
                onClick={() => handleAnswer(choice)}
                disabled={!!selected}
                className={`py-4 text-lg font-semibold rounded-2xl border transition-colors ${style}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="space-y-2">
            <p className="text-[#6B6860] font-semibold">{current.translation}</p>
            <p className="text-sm text-[#6B6860] bg-[#F7F4EE] rounded-xl p-3">{current.explanation}</p>
          </div>
        )}
      </Card>

      {selected && (
        <Button onClick={handleNext} fullWidth>
          {index + 1 === questions.length ? 'See results' : 'Next question'}
        </Button>
      )}
    </div>
  );
}
