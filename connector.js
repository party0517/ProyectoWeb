let chartInstance;

async function obtenerDatos() {
    const status = document.getElementById('status');
    try {
        const response = await fetch('http://127.0.0.1:5000/api/datos-grafica');
        const data = await response.json();
        
        status.innerText = "Estado: ¡Conectado y datos recibidos!";
        status.style.color = "green";

        actualizarGrafica(data);
    } catch (error) {
        status.innerText = "Estado: Error al conectar con el servidor";
        status.style.color = "red";
        console.error("Error en el fetch:", error);
    }
}

function actualizarGrafica(datos) {
    const ctx = document.getElementById('myChart').getContext('2d');
    
    const etiquetas = datos.map(item => item.producto);
    const valores = datos.map(item => item.ventas);

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: etiquetas,
            datasets: [{
                label: 'Unidades Vendidas',
                data: valores,
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(255, 206, 86, 0.6)'
                ],
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

async function processForm(e) {
    e.preventDefault();

    const requestBody = {
        name: document.getElementById('name').value,
        type: document.getElementById('type').value
    };

    console.log("Enviando a la DB:", requestBody);

    try {
        const response = await fetch('http://127.0.0.1:5000/api/guardar-producto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        const result = await response.json();
        
        if (response.ok) {
            alert("¡Producto '" + requestBody.name + "' guardado en la base de datos!");
            document.getElementById('userForm').reset(); 
        }
    } catch (error) {
        console.error("Error al guardar:", error);
        alert("No se pudo conectar con el servidor para guardar.");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', processForm);
    }
});