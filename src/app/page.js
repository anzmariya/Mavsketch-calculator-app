"use client"
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState(null);
  const [method, setMethod] = useState(null);
  const [history, setHistory] = useState([null]);

  const addition = ()=>{
    const add = parseInt(number1) + parseInt(number2);
    setResult(add);
    const output = `${number1} + ${number2} = ${add}`;
    setHistory(prev => [...prev, output]);
  }

  const substraction = ()=>{
    const sub = parseInt(number1) - parseInt(number2);
    setResult(sub);
    const output = `${number1} - ${number2} = ${sub}`;
    setHistory(prev => [...prev, output]);
  }

  const modular = ()=>{
    const mod = parseInt(number1) % parseInt(number2);
    setResult(mod);
    const output = `${number1} % ${number2} = ${mod}`;
    setHistory(prev => [...prev, output]);
  }

  const division = ()=>{
    const divide = parseInt(number1) / parseInt(number2);
    setResult(divide);
    const output = `${number1} / ${number2} = ${divide}`;
    setHistory(prev => [...prev, output]);
  }

  const calculation =()=>{
    if(method=="addition"){
      addition()
    }else if(method=="substraction"){
      substraction()
    }else if(method=="modular"){
      modular()
    }else if(method=="division"){
      division()
    }
  }

  const reset = () =>{
    setNumber1("");
    setNumber2("");
    setMethod(null);
    setResult(null);
    setHistory([null]);
  }

  useEffect(() => {
    console.log("Method:", method);
    console.log("Result:", result);
    console.log("History:", history);
  }, [result, method, history]);


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <div className="border rounded">
            <form>
              <div>
                <div className="flex justify-items-between">
                 <div className="border w-75 m-4 rounded hover:bg-gray-100">
                  <input type="button" value={"="} onClick={calculation} />
                  </div>
                 <div className="border w-75 m-4 rounded">
                  <input type="button" value={"AC"} onClick={reset}/>  
                 </div>
               </div>
                {/* enter 2 numbers */}
               <div className="flex justify-items-between">
                 <div className="border rounded w-75 m-4 hover:bg-gray-100">
                  <input type="number" value={number1} onChange={(e) => setNumber1(e.target.value)}  />
                  </div>
                 <div className="border rounded w-75 m-4 hover:bg-gray-100">
                  <input type="number" value={number2} onChange={(e) => setNumber2(e.target.value)}/>  
                 </div>
               </div>

               <div className="flex justify-items-between">
                {/* addition */}
                 <div className="border w-25 m-4 rounded hover:bg-gray-100">
                  <input type="button" value={"+"} onClick={(e) => setMethod("addition")}  />
                 </div>
                 {/* substraction */}
                 <div className="border w-25 m-4 rounded hover:bg-gray-100">
                  <input type="button" value={"-"} onClick={(e) => setMethod("substraction")}  />
                 </div>
                 {/* modular */}
                 <div className="border w-25 m-4 rounded hover:bg-gray-100">
                  <input type="button" value={"%"} onClick={(e) => setMethod("modular")}  />
                 </div>
                 {/* division */}
                 <div className="border w-25 m-4 rounded hover:bg-gray-100">
                  <input type="button" value={"/"} onClick={(e) => setMethod("division")}/>  
                 </div>
               </div>

                {/* result */}
                <div className="flex justify-items-center border rounded ms-4 me-4 mt-4 h-7 bg-primary hover:bg-gray-100">
                  <h3>{result}</h3>
                </div>
                {/* history */}
                <div className="border rounded h-75 ms-4 me-4 mb-4 hover:bg-gray-100">{history.map((item, index) => <div key={index}>{item}</div>)}</div>

              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
