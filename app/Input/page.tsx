'use client'
import React, { useState } from 'react';

export default function InputPage() {
  const [texto, setTexto] = useState('');
  const [opcao, setOpcao] = useState('');
  const [tarefas,setTarefas]=useState<string[]>([])
  const [novaTarefa,setNovaTarefa] = useState<string>("")
  const [indiceAEditar, setIndiceAEditar] = useState<number | null>(null)
  const [textoEditado, setTextoEditado]= useState<string>('')

  function adicionarTarefa(){
        setTarefas([...tarefas, novaTarefa])
        setNovaTarefa("")
      }
  function apgarTarefa(indexParaApagar:index){
    const novaLista=tarefas.filter((_,index)=>index!== indexParaApagar)
    setTarefas(novaLista);
  }
  function iniciarEdicao(index:number, textoAtual:string){
    setIndiceAEditar(index)
    setTextoEditado(textoAtual)
  } 
  function guardarEdicao(index:number){
    if(textoEditado.trim()==='')return;
    const novaLista =tarefas.map((tarefa,i)=>
      i === index ? textoEditado:tarefa
  );
  setTarefas(novaLista)
  setIndiceAEditar(null)
  }   

  return (
    <main className="p-20">
      <h1>Input</h1>
      <input
        type="text"
        placeholder="Escreve algo..."
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
      />
      <p>Texto digitado: {texto}</p>

      <h1>Opções de Tecnologias</h1>
      <select
        value={opcao}
        onChange={(event) => setOpcao(event.target.value)}
      >
        <option value="" disabled>Selecione uma tecnologia...</option>
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
        <option value="JavaScript">JavaScript</option>
      </select>

      <p>Tecnologia escolhida: {opcao}</p>

      <h1>Tarefas</h1>
      <input
      type="text" placeholder= "Tarefa..." value = {novaTarefa}
      onChange={(evento) =>setNovaTarefa(evento.target.value)}
      />
      <button onClick = {adicionarTarefa}>adicionarTarefa</button>
      <p>Tarefas:</p>
      <ul>
        {tarefas.map((tarefa,index)=>(
          <li key={index}>
            {indiceAEditar === index?(
              <>
              <input
              type = "text"
              value={textoEditado}
              onChange={(evento)=> setTextoEditado(evento.target.value)}/>
              <button onClick={() =>guardarEdicao(index)}>Guardar</button>
              <button onClick ={() =>setIndiceAEditar(null)}>Cancelar</button>
              </>
            ):(
              <>
              <span>{tarefa}</span>
              <button onClick={()=>iniciarEdicao(index,tarefa)}>Editar</button>
              <button onClick={()=>apgarTarefa(index)}>Apagar</button>

              </>
            )}
          </li>
        ))}
      </ul>

    </main>
  );
}
