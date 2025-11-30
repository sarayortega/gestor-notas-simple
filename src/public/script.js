const API_URL = '/api/notes';

async function cargarNotas() {
  try {
    const response = await fetch(API_URL);
    const notas = await response.json();

    const lista = document.getElementById('lista-notas');
    lista.innerHTML = '';

    if (notas.length === 0) {
      lista.innerHTML = '<p style="text-align:center; color:#999;">No hay notas aún. ¡Crea tu primera nota!</p>';
      return;
    }

    notas.forEach(nota => {
      const fecha = new Date(nota.fecha).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      const div = document.createElement('div');
      div.className = 'note';
      div.innerHTML = `
        <h3>${nota.titulo}</h3>
        <p>${nota.contenido}</p>
        <small>${fecha}</small>
      `;
      lista.appendChild(div);
    });
  } catch (error) {
    console.error('Error al cargar notas:', error);
  }
}

async function agregarNota() {
  const titulo = document.getElementById('titulo').value.trim();
  const contenido = document.getElementById('contenido').value.trim();

  if (!titulo || !contenido) {
    alert('Por favor completa título y contenido');
    return;
  }

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ titulo, contenido })
    });

    // Limpiar formulario
    document.getElementById('titulo').value = '';
    document.getElementById('contenido').value = '';

    // Recargar notas
    cargarNotas();
  } catch (error) {
    console.error('Error al agregar nota:', error);
    alert('Error al guardar la nota');
  }
}

// Cargar notas al iniciar
cargarNotas();