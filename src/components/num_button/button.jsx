import "./button.css"
import { useState } from "react"
const Button = () => {
    const Numbers = ["7", "8", "9", "X", "4", "5", "6", '+', "1", "2", "3", "-", ".", "0", "/", "*", "reset", "="]
    const operators = ["+", "-", "*", "/"]
    const [value, setValue] = useState(0)
    const [result, setResult] = useState(0)
    const onClickedButton = (num) => {

        console.log(num)
        if (value == 0) {
            if (num == "X") {
                setValue(0)
            }
            else {
                setValue(num)
            }
        }
        else {
            switch (num) {
                case "=":
                    if (!operators.includes(value[value.length - 1])) {
                        setValue((prev) => eval(prev).toString())
                    }
                    break;
                case "reset":
                    setValue(0)
                    break;
                case "X":
                    setValue((prev) => {
                        if (prev == "0" || prev.length == 1) {
                            return setValue(0)
                        }
                        else {
                            return prev.slice(0, -1)
                        }
                    })
                    break;
                default:
                    if (operators.includes(value[value.length - 1])) {
                        if (operators.includes(num)) {
                            setValue((prev2) => {
                                return prev2.slice(0, -1) + num
                            })
                        }
                        else {
                            return setValue((prev1) => prev1 + num)
                        }
                    }
                    else {
                        return setValue((prev1) => prev1 + num)
                    }
                    break;
            }
        }
    }
    return (
        <div>
            <input type="text" value={value} readOnly className="result"></input>
            <center>
                <div className="btn_grid">
                    {Numbers.map((num) => (
                        <button className="num_button" onClick={() => onClickedButton(num)}>{num}</button>
                    ))}
                </div>
            </center>
        </div>
    )
}
export default Button;