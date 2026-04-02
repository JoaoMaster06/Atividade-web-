import Image from "next/image";
import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-gray-300 text-black items-center flex flex-col justify-center w-screen h-screen">
      <h1 className="text-6xl font-serif">Cadastro de Produtos</h1>
          <div className="items-center flex flex-col justify-center w-20 h-10 bg-red-800 rounded-2xl mt-7">
            <Link href="/Sistema"
                className="text-2xl font-serif text-white"
            >
              Voltar
            </Link>
          </div>
        <div className="items-center flex flex-col justify-center w-130 h-150 bg-gray-300 ">
          <input placeholder="Nome do Produto"
                className="rounded-2xl w-100 h-10 bg-white pl-5"
          ></input>
          <input placeholder="Preço"
                className="rounded-2xl w-100 h-10 bg-white pl-5 mt-4"
          ></input>
          <input placeholder="Quantidade"
                className="rounded-2xl w-100 h-10 bg-white pl-5 mt-4"
          ></input>
          <button className="rounded-2xl w-50 h-10 bg-white pl-5 mt-10 cursor-pointer ">Cadastrar</button>
        </div>
    </div>
  );
}
