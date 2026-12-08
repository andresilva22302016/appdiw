'use client'
import React, { useState, useEffect } from 'react';

interface ContadorProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorProps) {
  const [likes, setLikes] = useState<number>(0);
  const [carregado, setCarregado] = useState<boolean>(false);

  // Chave única no localStorage para cada tecnologia (ex: "likes_HTML")
  const chaveStorage = `likes_${title}`;

  // 1. Carregar os likes guardados quando o componente abre
  useEffect(() => {
    const likesGuardados = localStorage.getItem(chaveStorage);
    if (likesGuardados !== null) {
      setLikes(Number(likesGuardados));
    }
    setCarregado(true);
  }, [chaveStorage]);

  // 2. Guardar no localStorage sempre que o número de likes mudar
  useEffect(() => {
    if (carregado) {
      localStorage.setItem(chaveStorage, String(likes));
    }
  }, [likes, chaveStorage, carregado]);

  function handleLike(event: React.MouseEvent<HTMLButtonElement>) {
    // Evita abrir o link do card caso o botão esteja dentro de um <Link>
    event.preventDefault();
    event.stopPropagation();

    setLikes((prevLikes) => prevLikes + 1);
  }

  return (
    <button
      onClick={handleLike}
      className="px-3 py-1.5 mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition flex items-center gap-1.5"
    >
      <span>👍</span>
      <span>{likes} {likes === 1 ? 'Like' : 'Likes'}</span>
    </button>
  );
}
