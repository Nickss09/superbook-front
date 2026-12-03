
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const quizzes = [
  {
    id: "amor-e-gelato",
    title: "Amor & Gelato",
    book: "Jenna Evans Welch",
    questions: 10,
    color: "blue",
    icon: "🍦",
  },
  {
    id: "quiz-literario",
    title: "Desafio Literário",
    book: "Conhecimentos gerais",
    questions: 8,
    color: "light",
    icon: "📚",
  },
  {
    id: "misterios",
    title: "Mistérios dos Livros",
    book: "Literatura e suspense",
    questions: 12,
    color: "yellow",
    icon: "🔎",
  },
];

export default function QuizzesPage() {
  const [search, setSearch] = useState("");

  const filteredQuizzes = quizzes.filter((quiz) =>
    `${quiz.title} ${quiz.book}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="quizzes-page">
      <header className="quiz-header">
        <Link href="/genres" className="quiz-logo">
          <Image
            src="/logo.png"
            alt="Superbook"
            width={55}
            height={55}
          />
          <span>superbook</span>
        </Link>

        <Link href="/genres" className="quiz-menu">
          ☰
        </Link>
      </header>

      <section className="quiz-content">
        <div className="quiz-heading">
          <h1>
            QUIZZES <span>LITERÁRIOS</span>
          </h1>
          <p>
            Descubra o quanto você conhece seus livros favoritos!
          </p>
        </div>

        <div className="quiz-search">
          <input
            type="search"
            placeholder="Pesquise seu livro ou quiz..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button" aria-label="Pesquisar">
            🔍
          </button>
        </div>

        <div className="quiz-section-title">
          <h2>Quizzes disponíveis</h2>
          <span>{filteredQuizzes.length} quizzes</span>
        </div>

        <div className="quiz-grid">
          {filteredQuizzes.map((quiz) => (
            <article
              key={quiz.id}
              className={`quiz-card ${quiz.color}`}
            >
              <div className="quiz-icon">{quiz.icon}</div>

              <div className="quiz-card-info">
                <span className="quiz-label">QUIZ LITERÁRIO</span>
                <h3>{quiz.title}</h3>
                <p>{quiz.book}</p>
                <span className="quiz-questions">
                  {quiz.questions} perguntas
                </span>
              </div>

              <Link
                href={`/quizzes/${quiz.id}`}
                className="quiz-button"
              >
                RESPONDER QUIZ
              </Link>
            </article>
          ))}
        </div>

        {filteredQuizzes.length === 0 && (
          <p className="quiz-empty">
            Nenhum quiz encontrado. Tente outra pesquisa!
          </p>
        )}

        <section className="quiz-create-banner">
          <div>
            <span className="quiz-create-icon">✦</span>
            <h2>Que tal criar seu próprio quiz?</h2>
            <p>
              Escolha um livro, prepare suas perguntas e
              compartilhe com outros leitores!
            </p>
          </div>

          <Link href="/quizzes/criar" className="quiz-create-button">
            + CRIAR QUIZ
          </Link>
        </section>
      </section>
    </main>
  );
}