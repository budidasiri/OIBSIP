const form = document.getElementById("converterForm");

const temperatureInput = document.getElementById("temperature");
const unitInput = document.getElementById("unit");

const error = document.getElementById("error");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const valueText = temperatureInput.value.trim();
    const temperature = Number(valueText);
    const unit = unitInput.value;

    error.textContent = "";

    if (valueText === "" || !Number.isFinite(temperature)) {
        error.textContent = "Please enter a valid numeric temperature.";
        clearResults();
        return;
    }

    let celsius;

    // Convert input into Celsius first

    if (unit === "C") {
        celsius = temperature;
    }
    else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else if (unit === "K") {
        celsius = temperature - 273.15;
    }

    // Check absolute zero

    if (celsius < -273.15) {
        error.textContent =
            "Temperature cannot be below absolute zero!";
        clearResults();
        return;
    }

    // Convert Celsius into all three units

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results

    celsiusResult.textContent =
        celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        kelvin.toFixed(2) + " K";

});

function clearResults() {
    celsiusResult.textContent = "--";
    fahrenheitResult.textContent = "--";
    kelvinResult.textContent = "--";
}