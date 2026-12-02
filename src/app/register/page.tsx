"use client";

import { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

import { api } from "@/src/http/api";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.name as unknown as HTMLInputElement).value;
    const email = (form.email as HTMLInputElement).value;
    const password = (form.password as HTMLInputElement).value;
    const username = (form.username as HTMLInputElement).value;
    const idade = Number((form.idade as HTMLInputElement).value);
    const totalPoints = 1000;

    const registerUserData = {
      name,
      email,
      password,
      username,
      idade,
      totalPoints,
    };

    try {
      const res = await api.post("/users", registerUserData);
      const data = res.data;

      if (data) {
        alert("Conta criada!");
        router.push("/genres");
      } else {
        alert("Erro ao cadastrar");
      }
    } catch (error) {
      console.error(error);
      alert("Erro no servidor");
    }
  }

  return (
    <main className="container">
      <div className="card">
        <Image
          src="/logo.png"
          alt="logo"
          className="logo"
          width={170}
          height={170}
        />

        <h1>
          Criar <span>conta</span>
        </h1>

        <p>Preencha os dados abaixo</p>

        <form className="form" onSubmit={handleRegister}>
          <input name="name" type="text" placeholder="Nome" />
          <input name="username" type="text" placeholder="Nome de usuário" />
          <input name="email" type="email" placeholder="Email" />
          <input type="number" name="idade" id="idade" placeholder="Idade" />
          <input name="password" type="password" placeholder="Senha" />

          <button type="submit">Cadastrar</button>
        </form>

        <p className="register">
          Já possui conta? <Link href="/">Fazer login</Link>
        </p>
      </div>
    </main>
  );
}
