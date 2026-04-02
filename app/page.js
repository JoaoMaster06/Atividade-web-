import Image from "next/image";
import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-black flex w-screen h-screen">
      <div className="bg-blue-950 flex flex-col justify-start items-start h-screen w-75">
        <div className="flex items-center justify-center w-75 h-30 ">
        <Image
            src="/Senac_logo.svg.png"
            alt="Foto do perfil"
            width={100}
            height={10}
        />
        </div>
        <h1 className="text-orange-500 text-3xl ml-9 mt-6">Links</h1>
        <Link href="/Imc2026"
          className="text-2xl text-orange-500 ml-10 mt-5"
          > 
          1.App de IMC
        </Link>
        <Link href="/Idade"
          className="text-2xl text-orange-500 ml-10 mt-5"
          > 
          2.App de Idade
        </Link>
        <Link href="/Crud"
          className="text-2xl text-orange-500 ml-10 mt-5"
          > 
          3.App Crud
        </Link>
      </div>
      <div className="flex justify-center items-center w-screen h-screen flex-col">
          <h1 className="text-orange-500 text-5xl">Bem vindos!!</h1>
          <h1 className="text-white text-2xl mt-3">Aplicativos web do curso senac</h1>
        </div>
    </div>
  );
}
