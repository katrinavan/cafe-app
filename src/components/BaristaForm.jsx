import { useEffect, useState } from "react";
import RecipeChoices from "./RecipeChoices";
import drinksJson from "../drinks.json";

const BaristaForm = () => {
  const [inputs, setInputs] = useState({
    temperature: "",
    milk: "",
    syrup: "",
    blended: "",
  });

  const [currentDrink, setCurrentDrink] = useState("");
  const [trueRecipe, setTrueRecipe] = useState({});

  const [correct_temp, setCheckedTemperature] = useState("");
  const [correct_milk, setCheckedMilk] = useState("");
  const [correct_syrup, setCheckedSyrup] = useState("");
  const [correct_blended, setCheckedBlended] = useState("");

  const ingredients = {
    temperature: ["hot", "lukewarm", "cold"],
    syrup: ["mocha", "vanilla", "toffee", "maple", "caramel", "other", "none"],
    milk: ["cow", "oat", "goat", "almond", "none"],
    blended: ["yes", "turbo", "no"],
  };

  const norm = (s = "") => s.trim().toLowerCase();
  const inList = (val, list) => list.map(norm).includes(norm(val));

  const getNextDrink = () => {
    const idx = Math.floor(Math.random() * drinksJson.drinks.length);
    const pick = drinksJson.drinks[idx];
    setCurrentDrink(pick.name);
    setTrueRecipe(pick.ingredients);
  };

  const onNewDrink = () => {
    setInputs({ temperature: "", milk: "", syrup: "", blended: "" });
    setCheckedTemperature("");
    setCheckedMilk("");
    setCheckedSyrup("");
    setCheckedBlended("");
    getNextDrink();
  };

  const onCheckAnswer = () => {
    
    const problems = [];
    if (!inList(inputs.temperature, ingredients.temperature))
      problems.push("temperature");
    if (!inList(inputs.syrup, ingredients.syrup)) problems.push("syrup");
    if (!inList(inputs.milk, ingredients.milk)) problems.push("milk");
    if (!inList(inputs.blended, ingredients.blended)) problems.push("blended");

    if (problems.length) {
      alert(
        `Please use one of the listed choices for: ${problems.join(", ")}.`
      );

      if (problems.includes("temperature")) setCheckedTemperature("wrong");
      if (problems.includes("syrup")) setCheckedSyrup("wrong");
      if (problems.includes("milk")) setCheckedMilk("wrong");
      if (problems.includes("blended")) setCheckedBlended("wrong");
      return; 
    }


    setCheckedTemperature(
      norm(trueRecipe.temp) === norm(inputs.temperature) ? "correct" : "wrong"
    );
    setCheckedSyrup(
      norm(trueRecipe.syrup) === norm(inputs.syrup) ? "correct" : "wrong"
    );
    setCheckedMilk(
      norm(trueRecipe.milk) === norm(inputs.milk) ? "correct" : "wrong"
    );
    setCheckedBlended(
      norm(trueRecipe.blended) === norm(inputs.blended) ? "correct" : "wrong"
    );
  };

  useEffect(() => {
    getNextDrink();
  }, []);

  return (
    <div>
      <h2>Hi, I'd like to order a:</h2>

      <div className="drink-container">
        <h2 className="mini-header">{currentDrink}</h2>
        <button type="button" className="button newdrink" onClick={onNewDrink}>
          🔄
        </button>
      </div>

      <form
        className="container"
        onSubmit={(e) => {
          e.preventDefault();
          onCheckAnswer();
        }}
      >
        {}
        <div className="mini-container">
          <h3>Temperature</h3>
          <div className={`answer-space ${correct_temp}`}>
            {inputs.temperature}
          </div>
          <RecipeChoices
            handleChange={(e) =>
              setInputs((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
              }))
            }
            label="temperature"
            choices={ingredients.temperature}
            currentVal={inputs.temperature}
          />
        </div>

        {}
        <div className="mini-container">
          <h3>Syrup</h3>
          <div className={`answer-space ${correct_syrup}`}>
            {inputs.syrup}
          </div>
          <RecipeChoices
            handleChange={(e) =>
              setInputs((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
              }))
            }
            label="syrup"
            choices={ingredients.syrup}
            currentVal={inputs.syrup}
          />
        </div>

        {}
        <div className="mini-container">
          <h3>Milk</h3>
          <div className={`answer-space ${correct_milk}`}>{inputs.milk}</div>
          <RecipeChoices
            handleChange={(e) =>
              setInputs((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
              }))
            }
            label="milk"
            choices={ingredients.milk}
            currentVal={inputs.milk}
          />
        </div>

        {}
        <div className="mini-container">
          <h3>Blended</h3>
          <div className={`answer-space ${correct_blended}`}>
            {inputs.blended}
          </div>
          <RecipeChoices
            handleChange={(e) =>
              setInputs((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
              }))
            }
            label="blended"
            choices={ingredients.blended}
            currentVal={inputs.blended}
          />
        </div>
      </form>

      <div className="button-container">
        <button type="button" className="button" onClick={onCheckAnswer}>
          Check Answer
        </button>
      </div>
    </div>
  );
};

export default BaristaForm;
