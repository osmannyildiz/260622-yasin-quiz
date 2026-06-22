"use client";

import { useMemo, useState } from "react";
import { questions, type Question } from "@/data/questions";

type ShuffledQuestion = {
  id: number;
  prompt: string;
  options: string[];
  // index into the shuffled options of the correct answer
  correctIndex: number;
  correctText: string;
};

function shuffle<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRun(source: Question[]): ShuffledQuestion[] {
  return shuffle(source).map((q) => {
    const correctText = q.options[q.correct];
    const options = shuffle(q.options);
    return {
      id: q.id,
      prompt: q.prompt,
      options,
      correctIndex: options.indexOf(correctText),
      correctText,
    };
  });
}

type Stage = "start" | "quiz" | "results";

export default function Quiz() {
  const [stage, setStage] = useState<Stage>("start");
  const [run, setRun] = useState<ShuffledQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [picked, setPicked] = useState<number | null>(null);

  const start = () => {
    const r = buildRun(questions);
    setRun(r);
    setAnswers(new Array(r.length).fill(null));
    setCurrent(0);
    setPicked(null);
    setStage("quiz");
  };

  const choose = (optionIndex: number) => {
    if (picked !== null) return; // lock once answered
    setPicked(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optionIndex;
      return next;
    });
  };

  const next = () => {
    if (current + 1 >= run.length) {
      setStage("results");
      return;
    }
    setCurrent((c) => c + 1);
    setPicked(null);
  };

  if (stage === "start") {
    return (
      <div className="card center">
        <h1>OB Final Exam</h1>
        <p className="muted">
          {questions.length} practice questions. Questions and answer options are
          shuffled on every run.
        </p>
        <button className="primary" onClick={start}>
          Start quiz
        </button>
      </div>
    );
  }

  if (stage === "results") {
    const correctCount = run.reduce(
      (acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0),
      0,
    );
    const total = run.length;
    const pct = Math.round((correctCount / total) * 100);
    const wrong = run
      .map((q, i) => ({ q, picked: answers[i] }))
      .filter(({ q, picked }) => picked !== q.correctIndex);

    return (
      <div>
        <div className="card center">
          <div className="score">{pct}%</div>
          <p className="muted">
            {correctCount} of {total} correct
          </p>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {wrong.length === 0 ? (
          <div className="card center">
            <p>Perfect run — nothing missed. 🎉</p>
          </div>
        ) : (
          <>
            <h2 className="section">
              Review ({wrong.length} missed)
            </h2>
            {wrong.map(({ q, picked }) => (
              <div className="card review" key={q.id}>
                <p className="qtext">{q.prompt}</p>
                {picked !== null && (
                  <div className="answer wrong">
                    <span className="tag">Your answer</span>
                    {q.options[picked]}
                  </div>
                )}
                {picked === null && (
                  <div className="answer wrong">
                    <span className="tag">Your answer</span>
                    <em>Not answered</em>
                  </div>
                )}
                <div className="answer correct">
                  <span className="tag">Correct</span>
                  {q.correctText}
                </div>
              </div>
            ))}
          </>
        )}

        <button className="primary" onClick={start}>
          Try again
        </button>
      </div>
    );
  }

  // quiz stage
  const q = run[current];
  const answered = picked !== null;

  return (
    <div>
      <div className="topbar">
        <span className="muted">
          Question {current + 1} / {run.length}
        </span>
        <div className="bar slim">
          <div
            className="bar-fill"
            style={{ width: `${((current + (answered ? 1 : 0)) / run.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="card">
        <p className="qtext">{q.prompt}</p>
        <div className="options">
          {q.options.map((opt, i) => {
            let cls = "option";
            if (answered) {
              if (i === q.correctIndex) cls += " correct";
              else if (i === picked) cls += " wrong";
              else cls += " dim";
            }
            return (
              <button
                key={i}
                className={cls}
                onClick={() => choose(i)}
                disabled={answered}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {answered && (
        <button className="primary" onClick={next}>
          {current + 1 >= run.length ? "See results" : "Next"}
        </button>
      )}
    </div>
  );
}
