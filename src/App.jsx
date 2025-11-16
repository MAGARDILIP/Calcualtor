import { useState } from "react";
import styles from "./App.module.css";
import ButtonsContainer from "./components/ButtonsContainer";
import Display from "./components/Display";

function App() {

  const [displayValue,setDisplayValue] =useState("");

   const handleOnClick = (value) =>{
  console.log(value)
  if(value==='C'){
    setDisplayValue("");
  }
  else if(value==="="){
    let result=eval(displayValue);
    setDisplayValue(result); 
  }
  else{
    let newValue = displayValue + value;
    setDisplayValue(newValue); 
  }
    
  };

  return (
    <div className={styles.calculator}>
      
        <Display displayValue={displayValue}/>
        <ButtonsContainer handleOnClick={handleOnClick} />
      
   
    </div>
  );
}

export default App;
