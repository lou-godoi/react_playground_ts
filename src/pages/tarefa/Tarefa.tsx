import { useEffect, useState } from "react";

function Tarefa() {

  const[completo, setCompleto] = useState(false);
  const[tarefa, setTarefa] = useState("");
  const[concluido, setConcluido] = useState("Concluir");

  useEffect(()=>{
    if(completo){
      setTarefa("Tarefa concluída");
      setConcluido("Cancelar");
    }else{
      setTarefa("Tarefa pendente");
      setConcluido("Concluir");
    }
  },[completo]);

  return (
    <div style={{marginTop: '100px'}}>
      <h2>Componenete tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua a tarefa</p>
      <button onClick={() => setCompleto(!completo)}>{concluido}</button>
    </div>
  )
}

export default Tarefa