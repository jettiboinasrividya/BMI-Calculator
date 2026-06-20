function calculateBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let unit = document.getElementById("unit").value;
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Please enter valid values.");
        return;
    }
    let heightInMeters;
    if (unit === "cm") {
        heightInMeters = height / 100;
    } else {
        heightInMeters = height * 0.0254;
    }
    let bmi = weight / (heightInMeters * heightInMeters);
    document.getElementById("bmi-value").innerText = bmi.toFixed(2);
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal Weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }
    document.getElementById("status").innerText =
        "Category: " + category;
}