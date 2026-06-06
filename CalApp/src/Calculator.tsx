import { evaluate } from "mathjs";
import { useState } from "react"
import "./App.css"

const Calculator = () => {

    const [value, setValue] = useState("");


    const handleDelete = () => {
        setValue((prev) => prev.slice(0, -1));
    }

    const handleClear = () => {
        setValue("");
    }

    const handleClick = (input:any) => {
        setValue((prev) => prev + input);
    }

    

    const handleCalculate = () => {
        try {
            setValue(evaluate(value).toString());
        } catch (error) {
            setValue("Math Error")
        }
    }

    return(
        <div>
            <h1>Simple Calculator App</h1>
            <main>
                <span>{value || "0"}</span>
                <section>
                    <button onClick={handleDelete}>del</button>
                    <button onClick={handleClear}>Cl</button>
                    <button onClick={() => handleClick("%")}>%</button>
                    <button onClick={() => handleClick("/")}>div</button>
                    <button onClick={() => handleClick("7")}>7</button>
                    <button onClick={() => handleClick("8")}>8</button>
                    <button onClick={() => handleClick("9")}>9</button>
                    <button onClick={() => handleClick("+")}>+</button>
                    <button onClick={() => handleClick("4")}>4</button>
                    <button onClick={() => handleClick("5")}>5</button>
                    <button onClick={() => handleClick("6")}>6</button>
                    <button onClick={() => handleClick("-")}>-</button>
                    <button onClick={() => handleClick("1")}>1</button>
                    <button onClick={() => handleClick("2")}>2</button>
                    <button onClick={() => handleClick("3")}>3</button>
                    <button onClick={() => handleClick("*")}>x</button>
                    <button onClick={() => handleClick("0")}>0</button>
                    <button onClick={() => handleClick(".")}>.</button>
                    <button onClick={handleCalculate}>=</button>
                </section>
            </main>
        </div>
    )
}

export default Calculator