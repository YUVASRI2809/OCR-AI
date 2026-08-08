import { useState } from 'react'
import {checkBackend} from "./services/api";

function App(){
  const[backendStatus, setBackendStatus] = useState("Not connected");
  
  async function handleBackendCheck(){
    try{
      
      const data = await checkBackend();
      if(data.status==="healthy"){
        setBackendStatus("Backend connected");
      }
    } catch{
       setBackendStatus("Backend connection Failed");
     } 
  }

  return (
    <div>
      <h1> OCR Based PDF Document Generator</h1>
      <p> convert images and documents into searchable pdf documents.</p>
        <button onClick={handleBackendCheck} >
          Check Backend
        </button>
      <p>{backendStatus}</p>
    </div>
  );
}
export default App;