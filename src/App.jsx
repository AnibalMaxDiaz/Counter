import { useState } from "react";
import "./App.css";
import logo from "./assets/LogoMax4.png";
import ClickCounter from "./components/ClickCounter";
import calculator from "./assets/images/calculator.png";
import clickCounterImage from "./assets/images/clickCounter.webp";
import click from "./assets/images/click.png";
import Button from "./components/Button";
import Counter from "./components/Counter";

function App() {
  const [count, setCount] = useState(0);
  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute("data-bs-theme");
    const newHtmlTheme = current === "dark" ? "light" : "dark";
    html.setAttribute("data-bs-theme", newHtmlTheme);

    const divCont = document.querySelector(".counter-container");
    const newDivTheme = newHtmlTheme === "dark" ? "light" : "dark";
    divCont.setAttribute("data-bs-theme", newDivTheme);
  }

  return (
    <>
      <div className="main-container">
        <div className="container text-center mt-3">
          <button 
            className="mode-button btn btn-secondary h-100" 
            onClick={toggleTheme}>
              Dark/Light Mode
          </button>
        </div>
        <div className="logo-container">
          <img
            className="logo"
            src={logo}
            alt="Logo Max"
            style={{ width: "200px" }}
            
          />
        </div>
        <h1 className="title">Clicks Counter</h1>
        <div className="counter-container " data-bs-theme="dark">
          <Counter number={count} />
        </div>
        <div className="buttons-container">
         
          <Button
            text="Click me!"
            isClickButton={true}
            onClick={() => setCount(count + 1)}
          />
          <img src={click} alt="Click image" height="45" />
          <Button
            text="Reset"
            isClickButton={false}
            onClick={() => setCount(0)}
          />
        </div>
      </div>
    </>
  );
}

export default App;

// Revisar cambio de color del div y el contador al hacer click en el botón de cambio de tema. El contador y el fondo del div deberían cambiar de color al alternar entre los temas oscuro y claro.