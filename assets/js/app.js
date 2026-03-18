document.addEventListener("DOMContentLoaded", function () {
    document.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault(); // Evita recargar la página

        // Capturar valores de los inputs
        let day = document.getElementById("day").value;
        let month = document.getElementById("month").value;
        let year = document.getElementById("year").value;

        // Convertir a número
        day = parseInt(day);
        month = parseInt(month);
        year = parseInt(year);

        // Obtener la fecha actual
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth() + 1; // Meses en JavaScript van de 0 a 11
        const currentDay = today.getDate();

        // Validar si la fecha ingresada es válida
        if (!isValidDate(year, month, day)) {
            document.getElementById("result").textContent = "Por favor, ingresa una fecha válida.";
           /* showError();*/
            return;
        }

        // Calcular la edad
        let ageYears = currentYear - year;
        let ageMonths = currentMonth - month;
        let ageDays = currentDay - day;

        // Ajustar si los meses o días son negativos
        if (ageDays < 0) {
            ageMonths -= 1;
            let previousMonthDays = new Date(currentYear, currentMonth - 1, 0).getDate();
            ageDays += previousMonthDays;
        }

        if (ageMonths < 0) {
            ageYears -= 1;
            ageMonths += 12;
        }

        // Mostrar resultados
        document.getElementById("YY").textContent = ageYears;
        document.getElementById("MM").textContent = ageMonths;
        document.getElementById("DD").textContent = ageDays;
    });
});

// Función para validar fecha
function isValidDate(year, month, day) {
    const inputDate = new Date(year, month - 1, day);
    return (
        inputDate.getFullYear() === year &&
        inputDate.getMonth() === month - 1 &&
        inputDate.getDate() === day &&
        year > 1900 && year <= new Date().getFullYear()
    );
}

// Función para mostrar error
/*function showError() {
    document.getElementById("YY").textContent = "--";
    document.getElementById("MM").textContent = "--";
    document.getElementById("DD").textContent = "--";
    alert("Por favor, ingresa una fecha válida.");
}*/
