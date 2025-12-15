document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener los elementos del DOM
    const temperatureInput = document.getElementById('temperature-input');
    const fromUnitSelect = document.getElementById('from-unit');
    const toUnitSelect = document.getElementById('to-unit');
    const convertButton = document.getElementById('convert-button');
    const converterForm = document.getElementById('converter-form');
    const resultText = document.getElementById('result-text');

    // 2. Función para validar el formulario y habilitar/deshabilitar el botón
    const validateForm = () => {
        const isInputFilled = temperatureInput.value !== '';
        // Verifica si se ha seleccionado una opción diferente al placeholder disabled
        const isFromUnitSelected = fromUnitSelect.value !== '';
        const isToUnitSelected = toUnitSelect.value !== '';

        // El botón se habilita solo si los 3 campos están llenos
        convertButton.disabled = !(isInputFilled && isFromUnitSelected && isToUnitSelected);
    };

    // 3. Agregar listeners de eventos para la validación
    temperatureInput.addEventListener('input', validateForm);
    fromUnitSelect.addEventListener('change', validateForm);
    toUnitSelect.addEventListener('change', validateForm);

    // Inicializar la validación al cargar la página (por si los valores iniciales son válidos)
    validateForm();

    // 4. Lógica de Conversión de Temperatura
    const convertTemperature = (value, fromUnit, toUnit) => {
        let tempInCelsius;

        // Paso 1: Convertir la temperatura de la unidad de origen a Celsius
        switch (fromUnit) {
            case 'celsius':
                tempInCelsius = value;
                break;
            case 'fahrenheit':
                // C = (F - 32) * 5/9
                tempInCelsius = (value - 32) * (5 / 9);
                break;
            case 'kelvin':
                // C = K - 273.15
                tempInCelsius = value - 273.15;
                break;
            default:
                return null;
        }

        let result;
        // Paso 2: Convertir de Celsius a la unidad de destino
        switch (toUnit) {
            case 'celsius':
                result = tempInCelsius;
                break;
            case 'fahrenheit':
                // F = C * 9/5 + 32
                result = (tempInCelsius * (9 / 5)) + 32;
                break;
            case 'kelvin':
                // K = C + 273.15
                result = tempInCelsius + 273.15;
                break;
            default:
                return null;
        }

        // Devolver el resultado redondeado a un decimal (como en el ejemplo)
        return result.toFixed(1);
    };

    // 5. Manejar el envío del formulario
    converterForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Previene el envío del formulario

        const temperature = parseFloat(temperatureInput.value);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        // Asegúrate de que los valores sean válidos antes de intentar la conversión
        if (isNaN(temperature) || fromUnit === '' || toUnit === '') {
            resultText.textContent = 'Por favor, asegúrate de que todos los campos sean válidos.';
            resultText.style.color = 'red';
            return;
        }

        // Previene la conversión si las unidades son las mismas
        if (fromUnit === toUnit) {
            resultText.textContent = `${temperature.toFixed(1)} ${fromUnit.charAt(0).toUpperCase() + fromUnit.slice(1)} is ${temperature.toFixed(1)} ${toUnit.charAt(0).toUpperCase() + toUnit.slice(1)}`;
            resultText.style.color = '#008000';
            return;
        }

        const convertedValue = convertTemperature(temperature, fromUnit, toUnit);

        if (convertedValue !== null) {
            // Formatear las unidades para que se vean bien en el resultado (ej: 'celsius' -> 'Celsius')
            const displayFromUnit = fromUnit.charAt(0).toUpperCase() + fromUnit.slice(1);
            const displayToUnit = toUnit.charAt(0).toUpperCase() + toUnit.slice(1);

            // Mostrar el resultado en el formato solicitado
            resultText.textContent = `${temperature.toFixed(1)} ${displayFromUnit} is ${convertedValue} ${displayToUnit}`;
            resultText.style.color = '#008000';
        } else {
            resultText.textContent = 'Error: Unidades de conversión no válidas.';
            resultText.style.color = 'red';
        }
    });
});