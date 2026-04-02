"use client";
import { useState } from "react";
import Image from "next/image";
import Link from 'next/link'
export default function calcular() {
  const [Idade, setidade] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    const calcular = 2026 - Idade;
    setResultado(calcular);
  }

  function limpar() {
    setResultado(null);
    setidade("");
  }

  return (
    <div className="bg-black text-black items-center flex flex-col justify-center w-screen h-screen">
      <h1 className="text-4xl text-orange-400">Calculadora</h1>
        <Link href="/"
            className="text-2xl text-blue-600 mt-5"
            > 
                Voltar
        </Link>
      <div className="items-center flex flex-col justify-center w-90 h-75 bg-gray-300 mt-10 rounded-2xl">
        <input
          placeholder="Idade"
          className="w-85 h-10 bg-white pl-5 border-2"
          type="number"
          value={Idade}
          onChange={(e) => setidade(e.target.value)}
        ></input>
       
        <button
          className="w-85 h-10 bg-blue-600 pl-5 mt-5 cursor-pointer items-center justify-center flex"
          onClick={calcular}
        >
          Calcular
        </button>
        <button
          className="w-85 h-10 bg-orange-400 pl-5 mt-5 cursor-pointer items-center justify-center flex"
          onClick={limpar}
        >
          Limpar
        </button>
        {resultado && (
          <div className="mt-4 p-3 bg-white rounded shadow">
            <p>
              <strong>Resultado:</strong> {resultado}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
