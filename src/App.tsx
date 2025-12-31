import { useState } from "react";
import "./App.css";
import words from "./wordList.json";
function App() {
  const [wordToGuess, setWordToGuess] = useState(() => {
    return words[Math.floor(Math.random() * words.length)];
  });
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongMoves , setWrongMoves] = useState(0);
  const letters: string[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  

  function handleClick(letter: string): void {
    console.log(letter);
    
    setGuessedLetters((prev) => [...prev, letter]);
    

    if(!wordToGuess.includes(letter)){
      setWrongMoves(wrongMoves+1);
    }
  }
  // function isWon(guessedLetters : string[]) : boolean{

  //   return true;
  // }
  return (
    <div className="h-screen flex flex-col  justify-evenly items-center">
      <div className="mb-2 h-5">
          {(guessedLetters.length - wrongMoves ===  new Set(wordToGuess).size) && (<div className="text-green-600">You Won refresh to get new word</div>)}
          {(wrongMoves > 6) && (<div className="text-red-600">You Loose Refresh to try again</div>)}
      </div>
      <div className="flex flex-col   items-center">
        <div className=" h-[4px] w-[209px] bg-black"></div>
        <div className="h-[20px] w-[4px] bg-black"></div>
        <div className={`h-[60px] w-[60px] border-black border-[4px] rounded-full ${wrongMoves > 0 ? "block" : "invisible"}`}></div>

        <div className={`h-[20px] w-[4px] bg-black ${wrongMoves > 1 ? "block" : "invisible"}`}></div>

        <div className="relative flex items-start -mt-1">
          <div className={`absolute h-[60px] w-[4px] bg-black origin-top rotate-[30deg] ${wrongMoves > 2 ? "block" : "invisible"}`}></div>
          <div className={` h-[70px] w-[4px] bg-black ${wrongMoves > 3 ? "block" : "invisible"}`}></div>
          <div className={`absolute h-[60px] w-[4px] bg-black origin-top -rotate-[30deg] ${wrongMoves > 4 ? "block" : "invisible"}`}></div>
        </div>
        <div className="relative flex items-start h-[60px] -mt-1">
          <div className={`absolute h-[60px] w-[4px] bg-black origin-top rotate-[30deg] ${wrongMoves > 5 ? "block" : "invisible"}`}></div>
          <div className={`absolute h-[60px] w-[4px] bg-black origin-top -rotate-[30deg] ${wrongMoves > 6 ? "block" : "invisible"}`}></div>
        </div>
      </div>
      {/* Word */}

      <div className="flex gap-2">
        {wordToGuess.split("").map((letter: string, index: number) => (
          <div key={index} className="w-5 flex flex-col items-center">
            <div className={`h-5 flex items-center justify-center font-bold ${guessedLetters.includes(letter) ? "text-black" : "text-red-600"}`}>
              {guessedLetters.includes(letter) || wrongMoves > 6  ? letter.toUpperCase() : ""}
            </div>

            <div className="w-full h-[4px] bg-black"></div>
          </div>
        ))}
      </div>

      {/* keyboard */}

      <div className="flex flex-wrap gap-2 ml-2 mr-2">
        {letters.map((letter: string) => (
          <button
            key={letter}
            className={`w-20 h-20 border rounded ${
              guessedLetters.includes(letter.toLowerCase())
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 active:scale-95"
            }`}
            onClick={() => handleClick(letter.toLowerCase())}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
