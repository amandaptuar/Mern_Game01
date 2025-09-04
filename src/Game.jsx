import React, { useEffect, useRef, useState } from "react";
import Topbar from "./Components/Topbar";
import Footer from "./Components/Footer";
import { useLocation } from "react-router-dom";

const Game = () => {
  const btnref = useRef(null);
  const btnref2 = useRef(null);
  const btnref3 = useRef(null);
  const btnref4 = useRef(null);
  const btnref5 = useRef(null);
  const btnref6 = useRef(null);
  const btnref7 = useRef(null);
  const btnref8 = useRef(null);
  const btnref9 = useRef(null);
  const location = useLocation()
  
    const winpattern=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,4,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [2,4,6],
]
  


  const [x, setx] = useState(0);
  const [y, sety] = useState(0);
  const [z, setz] = useState(0);
  const [turn, setturn] = useState(0);
  const [winner , setwinner] = useState()
  const [array, setarray] = useState(Array(9).fill(""));
  const [showvalue , setshowvalue] = useState('')


useEffect(() => {
  setturn(location.state)
},[])


useEffect(() => {
  turn == 0?setshowvalue('x'):setshowvalue('o')
})
  const checkwinner = () => {
    for ( let patterns of winpattern){
      const [a , b , c] = patterns
       if(array[a]&&array[b]&&array[c] && array[a] === array[b] && array[a]===array[c]){
        btnref.current.disabled = false;
        btnref2.current.disabled = false;
        btnref3.current.disabled = false;
        btnref4.current.disabled = false;
        btnref5.current.disabled = false;
        btnref6.current.disabled = false;
        btnref7.current.disabled = false;
        btnref8.current.disabled = false;
        btnref9.current.disabled = false;
        btnref.current.innerText = '';
        btnref2.current.innerText = '';
        btnref3.current.innerText = '';
        btnref4.current.innerText = '';
        btnref5.current.innerText = '';
        btnref6.current.innerText = '';
        btnref7.current.innerText = '';
        btnref8.current.innerText = '';
        btnref9.current.innerText = '';
        setarray(Array(9).fill(""))

        if(array[a] === 'x'){
          setx(x + 1)
        }else if(array[b] === 'o'){
          sety(y+1)
        }else{
          setz(z+1)
        }
        return;
       }else{
        if(btnref.current.innerText != "" && btnref2.current.innerText != "" && btnref3.current.innerText != "" && btnref4.current.innerText != "" && btnref5.current.innerText != "" && btnref6.current.innerText != "" && btnref7.current.innerText != "" && btnref8.current.innerText != "" && btnref9.current.innerText != ""){
          setz(z+1)
                  btnref.current.disabled = false;
        btnref2.current.disabled = false;
        btnref3.current.disabled = false;
        btnref4.current.disabled = false;
        btnref5.current.disabled = false;
        btnref6.current.disabled = false;
        btnref7.current.disabled = false;
        btnref8.current.disabled = false;
        btnref9.current.disabled = false;
        btnref.current.innerText = '';
        btnref2.current.innerText = '';
        btnref3.current.innerText = '';
        btnref4.current.innerText = '';
        btnref5.current.innerText = '';
        btnref6.current.innerText = '';
        btnref7.current.innerText = '';
        btnref8.current.innerText = '';
        btnref9.current.innerText = '';
        setarray(Array(9).fill(""))
        }
       }
    }  

  }
  useEffect(() => {
    checkwinner()
  },[turn])

  return (
    <div
      id="boxes"
      className=" min-h-screen flex flex-col bg-[rgba(26,43,52,255)]"
    >
      <Topbar playerTurn={showvalue}/>
      <div className=" h-80 w-90 mx-auto mt-8 rounded-2xl flex  flex-wrap pt-5 pl-9">
     
     
{/* btn1 */}
        <button
          ref={btnref}
          onClick={() => {
            if (turn == 0) {
              btnref.current.innerText = "x";
              btnref.current.style.color = "#36c1bd";
              setturn(1)
              array[0] = btnref.current.innerText
              btnref.current.disabled = true;
              console.log(array)

            } else {
              btnref.current.innerText = "o";
              btnref.current.style.color = "#d4a13d";
              setturn(0);
              array[0] = btnref.current.innerText
              btnref.current.disabled = true;
              console.log(array)
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>

{/* btn2 */}
        <button
          ref={btnref2}
          onClick={() => {
            if (turn == 0) {
              btnref2.current.innerText = "x";
              btnref2.current.style.color = "#36c1bd";
              setturn(1);
              array[1] = btnref2.current.innerText
              btnref2.current.disabled = true;
              console.log(array)
            } else {
              btnref2.current.innerText = "o";
              btnref2.current.style.color = "#d4a13d"
              setturn(0);
              array[1] = btnref2.current.innerText
              btnref2.current.disabled = true;
              console.log(array)
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>


{/* btn3 */}
        <button
          ref={btnref3}
          onClick={() => {
            if (turn == 0) {
              btnref3.current.innerText = "x";
              btnref3.current.style.color = "#36c1bd";
              setturn(1);
              array[2] = btnref3.current.innerText
              btnref3.current.disabled = true;
            } else {
              btnref3.current.innerText = "o";
              btnref3.current.style.color = "#d4a13d"
              setturn(0);
              array[2] = btnref3.current.innerText
              btnref3.current.disabled = true;
            }
          }}
         className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>


{/* btn4 */}
        <button
          ref={btnref4}
          onClick={() => {
            if (turn == 0) {
              btnref4.current.innerText = "x";
              btnref4.current.style.color = "#36c1bd";
              setturn(1);
              array[3] = btnref4.current.innerText
              btnref4.current.disabled = true;
            } else {
              btnref4.current.innerText = "o";
              btnref4.current.style.color = "#d4a13d"
              setturn(0);
              array[3] = btnref4.current.innerText
              btnref4.current.disabled = true;
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>



{/* btn5 */}
        <button
          ref={btnref5}
          onClick={() => {
            if (turn == 0) {
              btnref5.current.innerText = "x";btnref5.current.style.color = "#36c1bd";
              setturn(1);
              array[4] = btnref5.current.innerText
              btnref5.current.disabled = true;
            } else {
              btnref5.current.innerText = "o";
              btnref5.current.style.color = "#d4a13d"
              setturn(0);
              array[4] = btnref5.current.innerText
              btnref5.current.disabled = true;
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>


{/* btn6 */}
        <button
          ref={btnref6}
          onClick={() => {
            if (turn == 0) {
              btnref6.current.innerText = "x";
btnref6.current.style.color = "#36c1bd";              setturn(1);
              array[5] = btnref6.current.innerText
              btnref6.current.disabled = true;
            } else {
              btnref6.current.innerText = "o";
              btnref6.current.style.color = "#d4a13d"
              setturn(0);
              array[5] = btnref6.current.innerText
              btnref6.current.disabled = true;
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>



{/* btn7 */}
        <button
          ref={btnref7}
          onClick={() => {
            if (turn == 0) {
              btnref7.current.innerText = "x";
              btnref7.current.style.color = "#36c1bd"; 
                
              setturn(1);
              array[6] = btnref7.current.innerText
              btnref7.current.disabled = true;
            } else {
              btnref7.current.innerText = "o";
              btnref7.current.style.color = "#d4a13d"
              setturn(0);
              array[6] = btnref7.current.innerText
              btnref7.current.disabled = true;
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>


{/* btn8 */}
        <button
          ref={btnref8}
          onClick={() => {
            if (turn == 0) {
              btnref8.current.innerText = "x";
              btnref8.current.style.color = "#36c1bd"
              setturn(1);
             array[7] = btnref8.current.innerText
              btnref8.current.disabled = true;
            } else {
              btnref8.current.innerText = "o";
              btnref8.current.style.color = "#d4a13d"
              setturn(0);
              array[7] = btnref8.current.innerText
              btnref8.current.disabled = true;
            }
          }}
          className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>



  {/* btn9 */}
        <button
          ref={btnref9}
          onClick={() => {
            if (turn == 0) {
              btnref9.current.innerText = "x";
              btnref9.current.style.color = "#36c1bd"
              setturn(1);
              array[8] = btnref9.current.innerText
              btnref9.current.disabled = true;
            } else {
              btnref9.current.innerText = "o";
              btnref9.current.style.color = "#d4a13d"
              setturn(0);
              array[8] = btnref9.current.innerText
              btnref9.current.disabled = true;
            }
          }}
         className={`h-20 w-20  rounded-md mr-5 shadow-[0_4px_6px_rgba(0,0,0,1)] border-gray-600 opacity-70 border text-7xl relative bottom-3 font-extrabold `}
        ></button>



      </div>
      <Footer scorex={x} scorey={y} draw={z} />
    </div>
  );
};

export default Game;
