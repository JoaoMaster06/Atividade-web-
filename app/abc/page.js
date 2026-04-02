"use client";
import { useState } from "react";
import Image from "next/image";
export default function calcular() {
  const [Valor_A, setValor_A] = useState("");
  const [Valor_B, setValor_B] = useState("");
  const [Valor_C, setValor_C] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    const calcular =
      parseFloat(Valor_A) + parseFloat(Valor_B) + parseFloat(Valor_C);
    setResultado(calcular);
  }

  function limpar() {
    setResultado(null);
    setValor_A("");
    setValor_B("");
    setValor_C("");
  }

  return (
    <div className="bg-black text-black items-center flex flex-col justify-center w-screen h-screen">
      <h1 className="text-4xl text-orange-400">Calculadora</h1>
      <div className="items-center flex flex-col justify-center w-90 h-100 bg-gray-300 mt-10 rounded-2xl">
        <input
          placeholder="Valor_A"
          className="w-85 h-10 bg-white pl-5 border-2"
          type="number"
          value={Valor_A}
          onChange={(e) => setValor_A(e.target.value)}
        ></input>
        <input
          placeholder="Valor_B"
          className="w-85 h-10 bg-white pl-5 border-2 mt-5"
          type="number"
          value={Valor_B}
          onChange={(e) => setValor_B(e.target.value)}
        ></input>
        <input
          placeholder="Valor_C"
          className="w-85 h-10 bg-white pl-5 border-2 mt-5"
          type="number"
          value={Valor_C}
          onChange={(e) => setValor_C(e.target.value)}
        ></input>
        <button
          className="w-85 h-10 bg-blue-600 pl-5 mt-5 cursor-pointer items-center justify-center flex"
          onClick={calcular}
        >
          Soma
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
