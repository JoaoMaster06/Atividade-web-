"use client";
import { useState } from "react";
import Image from "next/image";
import Link from 'next/link'
export default function Crud() {

  const [nome, setnome] = useState("");
  const [email, setemail] = useState("");
  const [celular, setcelular] = useState("");
  const [cidade, setcidade] = useState("");
  const [idade, setidade] = useState("");


  function limparCrud() {
    setnome("");
    setemail("");
    setcelular("");
    setcidade("");
    setidade("");
  }



  return (
    <div className="bg-black text-black items-center flex flex-col justify-center w-screen h-screen">
        <h1 className="text-4xl text-orange-400">Cadastro de alunos</h1>
        <Link href="/"
            className="text-2xl text-blue-600 mt-5"
            > 
                Voltar
        </Link>
            <div className="items-center flex flex-col justify-center w-90 h-130 bg-gray-300 mt-10 rounded-2xl">
                <input placeholder="Nome"
                    className="w-85 h-10 bg-white pl-5 border-2"
                    type="number"
                    vaue={nome}
                    onChange={(e) => setPeso(e.target.value)}
                ></input>
                <input placeholder="Email"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                    type="number"
                    vaue={email}
                    onChange={(e) => setAltura(e.target.value)}
                ></input>
                <input placeholder="Celular"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                    type="number"
                    vaue={celular}
                    onChange={(e) => setAltura(e.target.value)}
                ></input>
                <input placeholder="Cidade"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                    type="number"
                    vaue={cidade}
                    onChange={(e) => setAltura(e.target.value)}
                ></input>
                <input placeholder="Idade"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                    type="number"
                    vaue={idade}
                    onChange={(e) => setAltura(e.target.value)}
                ></input>
                <button className="w-85 h-10 bg-blue-600 pl-5 mt-5 cursor-pointer items-center justify-center flex"
                        onClick={Crud}
                >
                Cadastrar
                </button>
                <button className="w-85 h-10 bg-orange-400 pl-5 mt-5 cursor-pointer items-center justify-center flex"
                        onClick={limparCrud}
                >
                Limpar
                </button>
                
            </div>
    </div>
  );
}