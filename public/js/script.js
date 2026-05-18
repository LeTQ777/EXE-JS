
const calculateBMI = (weight, height) => {
    const bmi = weight / (height * height);
    let assessment = "";

    if (bmi < 18.5) {
        assessment = "Gầy";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        assessment = "Bình thường";
    } else {
        assessment = "Thừa cân";
    }

    return {
        bmiValue: bmi.toFixed(1),
        assessment: assessment
    };
};


const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const btnCalculate = document.querySelector(".hw-item button");
const resultOutput = document.getElementById("result-bmi");

btnCalculate.addEventListener("click", () => {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        resultOutput.innerHTML = "Vui lòng nhập chiều cao và cân nặng hợp lệ.";
        return;
    }

    const result = calculateBMI(weight, height);

    resultOutput.innerHTML = `Kết quả: <strong>${result.bmiValue}</strong> - Nhận xét: <strong>${result.assessment}</strong>`;
});