import { useState } from "react";
import { HiMiniDivide } from "react-icons/hi2";
import { FiDelete } from "react-icons/fi";
import { LiaTimesSolid } from "react-icons/lia";
import { evaluate } from "mathjs";

const App = () => {
  const [input, setInput] = useState("");

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleCalculate = () => {
    try {
      setInput(evaluate(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const handleToggleSign = () => {
    if (!input || input === "0") return;
    setInput((prev) =>
      prev.startsWith("-") ? prev.slice(1) : "-" + prev
    );
  };

  return (
    <div className="h-max-content flex items-center flex-col">
      <style>{`
        @keyframes pop {
          0%   { transform: scale(1); }
          50%  { transform: scale(0.88); }
          100% { transform: scale(1); }
        }
        .btn-pop:active {
          animation: pop 0.15s ease-in-out;
        }
      `}</style>

      <h1 className="text-[#fff] text-[30px] mt-[30px] mb-[30px]">
        Simple Calculator App
      </h1>
      <div className="w-[370px] h-max-content rounded-2xl flex flex-col items-center border-[2px]">
        <div className="w-[320px] h-[80px] rounded-2xl mb-[50px] mt-[30px] flex justify-end items-center text-[35px] text-[#fff] border-[1px] px-[15px]">
          <span className="overflow-x-auto whitespace-nowrap scrollbar-none max-w-full text-right">
            {input || "0"}
          </span>
        </div>
        <div className="w-[320px] h-[370px] rounded-2xl flex flex-col justify-between mb-[30px]">
          <div className="w-full h-[62px] flex justify-between items-center">
            <button
              onClick={handleDelete}
              className="btn-pop w-[62px]  active:brightness-75 h-[100%] bg-[#31364e] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              <FiDelete />
            </button>
            <button
              onClick={handleClear}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#31364e] rounded-[50%] text-[27px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              C
            </button>
            <button
              onClick={() => handleClick("%")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#31364e] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              %
            </button>
            <button
              onClick={() => handleClick("/")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#e48e0d] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              <HiMiniDivide />
            </button>
          </div>
          <div className="w-full h-[62px] flex justify-between items-center">
            <button
              onClick={() => handleClick("7")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              7
            </button>
            <button
              onClick={() => handleClick("8")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              8
            </button>
            <button
              onClick={() => handleClick("9")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              9
            </button>
            <button
              onClick={() => handleClick("*")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#e48e0d] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              <LiaTimesSolid />
            </button>
          </div>
          <div className="w-full h-[62px] flex justify-between items-center">
            <button
              onClick={() => handleClick("4")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              4
            </button>
            <button
              onClick={() => handleClick("5")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              5
            </button>
            <button
              onClick={() => handleClick("6")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              6
            </button>
            <button
              onClick={() => handleClick("-")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#e48e0d] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              -
            </button>
          </div>
          <div className="w-full h-[62px] flex justify-between items-center">
            <button
              onClick={() => handleClick("1")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              1
            </button>
            <button
              onClick={() => handleClick("2")}
              className="btn-pop w-[62px]  active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              2
            </button>
            <button
              onClick={() => handleClick("3")}
              className="btn-pop w-[62px]  active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              3
            </button>
            <button
              onClick={() => handleClick("+")}
              className="btn-pop w-[62px]  active:brightness-75 h-[100%] bg-[#e48e0d] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              +
            </button>
          </div>
          <div className="w-full h-[62px] flex justify-between items-center">
            <button
              onClick={handleToggleSign}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[24px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              +/-
            </button>
            <button
              onClick={() => handleClick("0")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              0
            </button>
            <button
              onClick={() => handleClick(".")}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] bg-[#484f71] rounded-[50%] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              .
            </button>
            <button
              onClick={handleCalculate}
              className="btn-pop w-[62px] active:brightness-75 h-[100%] rounded-[50%] bg-[#e48e0d] text-[30px] text-[#fff] flex items-center justify-center cursor-pointer"
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;