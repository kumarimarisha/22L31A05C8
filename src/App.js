import React from 'react'
import {useState} from 'react'
import './App.css'
const App = () => {
  const [login,setLogin]=useState(false);
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [text,setText]=useState("");
  const [data,setData]=useState([]);
  
  const handleLogin=()  =>{
    if(username.trim()!=="" && password.trim()!==""){
      setLogin(true);
    }
  }
  const handleSubmit=()=>{
    if(text.trim===""|| data.length>5)return ;
    const url="https://short.ly/"+Math.random().toString(36).substring(2,7);
    setData([...data,{original:text,short:url}]);
    setText("");
  }
  if(!login){
   return(
    <div style={{margin:'50px'}}>
      <input value={username} style={{border: '1px solid black', borderRadius: '5px', padding: '10px', margin: '10px'}} placeholder='Enter username' onChange={(e)=>setUsername(e.target.value)}></input>
      <input type="password" value={password} style={{border: '1px solid black', borderRadius: '5px', padding: '10px', margin: '10px'}} placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)}></input>
      <button type='submit' className='btn' onClick={handleLogin}>Login</button>
    </div>
   )
  }
  return (
    <div>
      <input value={text} style={{border: '1px solid black', borderRadius: '5px', padding: '10px', margin: '10px'}} placeholder='Enter url' onChange={(e)=>setText(e.target.value)} disabled={data.length>5}></input>
      <button type='submit' className='btn' onClick={handleSubmit} disabled={data.length>5}>Submit</button>
      <div>
        <ul>
        {data.map((item,index)=>(
          <div key={index} className='item'>{item.original}
          <div>shortened:<a href={item.short} target="_blank" rel="noopener noreferrer">{item.short}</a></div>
          </div>
          
        ))}
        </ul>
        {data.length>5 && <div className='error'>You can add only 5 urls</div>}
      </div>
    </div>
    
  )
}

export default App
