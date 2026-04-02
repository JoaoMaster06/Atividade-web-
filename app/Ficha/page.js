"use client";
import { useState } from "react";
import Image from "next/image";
export default function Ficha() {

    const [nome, setnome] = useState("");
    const [email, setemail] = useState("");
    const [telefone, settelefone] = useState("");
    const [idade, setidade] = useState("");


  const limpar = () => {
    setnome(null);
    setemail("");
    settelefone("");
    setidade("");
}

    return (
    <div className="bg-black text-black items-center flex flex-col justify-center w-screen h-screen">
        <h1 className="text-4xl text-orange-400">Ficha do aluno</h1>
            <div className="items-center flex flex-col justify-center w-90 h-100 bg-gray-300 mt-10 rounded-2xl">
                <input placeholder="Nome"
                    className="w-85 h-10 bg-white pl-5 border-2"
                    type="text"
                    value={nome}
                    onChange={(e) => set}
                ></input>
                <input placeholder="Email"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                ></input>
                <input placeholder="Telefone"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                ></input>
                <input placeholder="Idade"
                    className="w-85 h-10 bg-white pl-5 border-2 mt-5"
                ></input>
                <button className="w-85 h-10 bg-blue-600 pl-5 mt-5 cursor-pointer items-center justify-center flex">Enviar-Dados</button>
                <button className="w-85 h-10 bg-orange-400 pl-5 mt-5 cursor-pointer items-center justify-center flex">Limpar</button>
            </div>
    </div>        
    );
}
