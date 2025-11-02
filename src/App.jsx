
import Counter from  './counter';
import Batsman from './batsman';

import './App.css'
function App() {

  function handleClick(){
    alert('I am clicked')
  }
 
 const handleClick3 = () =>{
  alert('clicked-3')
 }

 function WillWin(){
  alert('I have to Do the task like compete the 15 goals- a test of  me?  The journey is success ')
 }

const handleAdd5 = (num)=> {
  const newNum = num + 5;
  alert(newNum);
}

  return (
    <>

      <h3>Vite + React</h3>

     
  <Batsman />


      <Counter />
      {/* <button onClick={handleClick()}>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>

      <button onClick={handleClick3}>Click me 3 </button>
      <button onClick={() => handleAdd5(10)}>Click Button 5</button>
      <button onClick={WillWin}>Remember the goals?</button>
   
    
    </>
  )
}

export default App
