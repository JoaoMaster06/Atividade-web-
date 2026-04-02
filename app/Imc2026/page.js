"use client";
import { useState } from "react";
import Image from "next/image";
import Link from 'next/link'
export default function IMC() {

  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);
  const [classificacao, setClassificacao] = useState("");


  function calcularIMC() {
    if (!peso || !altura) return;

    const imc = peso / (altura * altura);
    setResultado(imc.toFixed(2));

    if (imc < 18.5) setClassificacao("Abaixo do peso");
    else if (imc < 25) setClassificacao("Peso normal");
    else if (imc < 30) setClassificacao("Sobrepeso");
    else setClassificacao("Obesidade");
  }

  function limparIMC() {
    setResultado(null);
    setClassificacao("");
    setAltura("");
    setPeso("");
  }



  return (
    <div className="bg-black text-black items-center flex flex-col justify-center w-screen h-screen">
        <h1 className="text-4xl text-orange-400">Calculadora de IMC</h1>
          <Link href="/"
            className="text-2xl text-blue-600 mt-5"
            > 
                Voltar
        </Link>
            <div className="items-center flex flex-col justify-center w-90 h-100 bg-gray-300 mt-10 rounded-2xl">
                <input placeholder="Peso"
                    className="w-85 h-10 bg-white pl-5 border-2"
                    type="number"
                    vaue={peso}
                    onChange={(e) => setPeso(e.target.value)}
                ></input>
                <input placeholder="Altura"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                    type="number"
                    vaue={altura}
                    onChange={(e) => setAltura(e.target.value)}
                ></input>
                <button className="w-85 h-10 bg-blue-600 pl-5 mt-5 cursor-pointer items-center justify-center flex"
                        onClick={calcularIMC}
                >
                Calcular-IMC
                </button>
                <button className="w-85 h-10 bg-orange-400 pl-5 mt-5 cursor-pointer items-center justify-center flex"
                        onClick={limparIMC}
                >
                  Limpar
                </button>
                {resultado && (
                  <div className="mt-4 p-3 bg-white rounded shadow">
                    <p><strong>IMC:</strong> {resultado}</p>
                    <p><strong>Classificação:</strong> {classificacao}</p>
                  </div>
                )}
              </div>
    </div>
  );
}