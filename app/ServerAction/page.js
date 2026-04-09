import Image from "next/image";
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex items-center justify-center bg-black h-screen w-screen">
        <div className="bg-sky-900 h-75 w-100 flex flex-col items-center justify-center rounded-xl">
          <h1 className="text-3xl text-cyan-200">Server Action</h1>
          <button className="bg-purple-500 text-white w-70 h-10 rounded-xl mt-5 cursor-pointer">Ações no servidor (Back-END)</button>
          <button className="bg-emerald-400 text-white w-70 h-10 rounded-xl mt-5 cursor-pointer">Ações no Cliente (Front-END)</button>
          <button className="bg-teal-500 text-white w-70 h-10 rounded-xl mt-5 cursor-pointer">Dashboard</button>
        </div>
    </div>
  );
}