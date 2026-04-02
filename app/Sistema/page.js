import Image from "next/image";
import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-gray-300 text-black items-center flex flex-col justify-center w-screen h-screen">
        <h1 className="text-6xl font-serif">Sistema de cadastro</h1>
        <div className="items-center flex flex-col justify-center w-130 h-150">
          <div className="items-center flex flex-col justify-center w-100 h-20 bg-red-800 rounded-2xl mt-7">
            <Link href="/Produtos"
                className="text-2xl font-serif text-white"
            >
              Cadastros de produtos
            </Link>
          </div>
          <div className="items-center flex flex-col justify-center w-100 h-20 bg-red-800 rounded-2xl mt-7">
            <Link href="/Clientes"
                className="text-2xl font-serif text-white"
            >
              Cadastros de clientes
            </Link>
          </div>
          <div className="items-center flex flex-col justify-center w-100 h-20 bg-red-800 rounded-2xl mt-7">
            <Link href="/Fornecedor"
                className="text-2xl font-serif text-white"
            >
              Cadastros de Fornecedor
            </Link>
          </div>
        </div>
    </div>
  );
}
