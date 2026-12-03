
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export default function CreateQuizPage() {
  const [title, setTitle] = useState("");
  const [book, setBook] = useState("");
  const [description, setDescription] = useState("");

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [message, setMessage] = useState("");

  function updateOption(index: number, value: string) {
    setOptions((previous) =>
      previous.map((option, i) => (i === index ? value : option))
    );
  }

  function addQuestion() {
    if (!question.trim()) {
      alert("Digite uma pergunta!");
      return;
    }

    if (options.some((option) => !option.trim())) {
      alert("Preencha todas as alternativas!");
      return;
    }

    const newQuestion: Question = {
      id: Date.now(),
      text: question,
      options,
      correctAnswer,
    };

    setQuestions((previous) => [...previous, newQuestion]);

    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer(0);
    setMessage("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !book.trim()) {
      alert("Preencha o título e o nome do livro!");
      return;
    }

    if (questions.length === 0) {
      alert("Adicione pelo menos uma pergunta!");
      return;
    }

    setMessage(
      `Quiz "${title}" preparado com ${questions.length} pergunta(s)!`
    );

    console.log({
      title,
      book,
      description,
      questions,
    });
  }

  return (
    <main className="create-quiz-page">
      <header className="create-header">
        <Link href="/quizzes" className="back-link">
          ← Voltar aos quizzes
        </Link>

        <h1>
          SUPER<span>BOOK</span>
        </h1>
      </header>

      <section className="create-container">
        <div className="create-heading">
          <span>✦ ÁREA DO LEITOR</span>
          <h2>CRIAR QUIZ</h2>
          <p>Compartilhe seus conhecimentos literários!</p>
        </div>

        <form onSubmit={handleSubmit} className="create-form">
          <div className="create-section">
            <h3>01. Informações do quiz</h3>

            <label>Título do quiz</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: O quanto você conhece Amor & Gelato?"
            />

            <label>Nome do livro</label>
            <input
              value={book}
              onChange={(e) => setBook(e.target.value)}
              placeholder="Digite o nome do livro"
            />

            <label>Descrição</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Conte um pouco sobre seu quiz..."
              rows={3}
            />
          </div>

          <div className="create-section">
            <h3>02. Adicionar perguntas</h3>

            <label>Sua pergunta</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Digite sua pergunta..."
              rows={3}
            />

            <label>Alternativas</label>

            {options.map((option, index) => (
              <div className="option-input" key={index}>
                <input
                  type="radio"
                  name="correctAnswer"
                  checked={correctAnswer === index}
                  onChange={() => setCorrectAnswer(index)}
                  aria-label={`Marcar alternativa ${index + 1} como correta`}
                />

                <input
                  value={option}
                  onChange={(e) =>
                    updateOption(index, e.target.value)
                  }
                  placeholder={`Alternativa ${index + 1}`}
                />
              </div>
            ))}

            <p className="correct-hint">
              Selecione o círculo da alternativa correta.
            </p>

            <button
              type="button"
              className="add-question-button"
              onClick={addQuestion}
            >
              + ADICIONAR PERGUNTA
            </button>
          </div>

          {questions.length > 0 && (
            <div className="create-section">
              <h3>03. Perguntas adicionadas</h3>

              {questions.map((item, index) => (
                <div className="added-question" key={item.id}>
                  <strong>
                    Pergunta {index + 1}: {item.text}
                  </strong>

                  <p>
                    Resposta correta:{" "}
                    {item.options[item.correctAnswer]}
                  </p>
                </div>
              ))}
            </div>
          )}

          <button type="submit" className="publish-quiz-button">
            FINALIZAR QUIZ
          </button>

          {message && (
            <p className="success-message">{message}</p>
          )}
        </form>
      </section>
    </main>
  );
}
