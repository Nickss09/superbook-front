
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "../../../http/api";

type Option = {
  id: number;
  text: string;
  isCorrect: boolean;
};

type Question = {
  id: number;
  question: string;
  explanation?: string;
  options: Option[];
};

type Quiz = {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
};

export default function QuizPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadQuiz() {
      try {
        const { data } = await api.get(`/quizzes/${id}`);
        setQuiz(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar o quiz.");
      } finally {
        setLoading(false);
      }
    }

    loadQuiz();
  }, [id]);

  function selectAnswer(questionId: number, optionId: number) {
    if (finished) return;

    setAnswers((previous) => ({
      ...previous,
      [questionId]: optionId,
    }));
  }

  function finishQuiz() {
    if (!quiz) return;

    if (Object.keys(answers).length !== quiz.questions.length) {
      alert("Responda todas as perguntas antes de finalizar!");
      return;
    }

    setFinished(true);
  }

  const score = quiz
    ? quiz.questions.filter((question) => {
        const selectedId = answers[question.id];
        return question.options.find(
          (option) => option.id === selectedId
        )?.isCorrect;
      }).length
    : 0;

  if (loading) {
    return <main className="quiz-container">Carregando quiz...</main>;
  }

  if (error || !quiz) {
    return (
      <main className="quiz-container">
        {error || "Quiz não encontrado."}
      </main>
    );
  }

  return (
    <main className="quiz-container">
      <div className="quiz-content">
        <h1>{quiz.title}</h1>

        {quiz.description && <p>{quiz.description}</p>}

        {quiz.questions.map((question, index) => (
          <section className="question-card" key={question.id}>
            <h2>
              {index + 1}. {question.question}
            </h2>

            <div className="options-list">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.id;
                const correct = option.isCorrect;

                let optionClass = selected ? "selected" : "";

                if (finished && correct) {
                  optionClass = "correct";
                } else if (finished && selected && !correct) {
                  optionClass = "incorrect";
                }

                return (
                  <button
                    type="button"
                    key={option.id}
                    className={`option-button ${optionClass}`}
                    onClick={() =>
                      selectAnswer(question.id, option.id)
                    }
                    disabled={finished}
                  >
                    {option.text}
                  </button>
                );
              })}
            </div>

            {finished && question.explanation && (
              <p className="explanation">
                {question.explanation}
              </p>
            )}
          </section>
        ))}

        {!finished ? (
          <button
            type="button"
            className="finish-button"
            onClick={finishQuiz}
          >
            Finalizar quiz
          </button>
        ) : (
          <section className="result-card">
            <h2>Quiz finalizado!</h2>
            <p>
              Você acertou {score} de {quiz.questions.length} perguntas.
            </p>
            <button
              type="button"
              className="finish-button"
              onClick={() => window.location.reload()}
            >
              Tentar novamente
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
