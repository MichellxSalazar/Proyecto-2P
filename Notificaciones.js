// Datos de las notificaciones para estudiante
const notificaciones = {
    '1': {
        titulo: 'Tutoría aceptada',
        descripcion: 'El profesor Juan Martínez ha aceptado tu solicitud de tutoría de Cálculo Diferencial. Fecha: 15 Oct 2025, 10:00 AM. Duración: 1 hora. Ubicación: Aula 302. Por favor llega 5 minutos antes.',
        fecha: '12 Oct 2025, 09:45 AM'
    },
    '2': {
        titulo: 'Recordatorio: Tutoría próxima',
        descripcion: 'Recuerda que tienes programada una tutoría de Física con el profesor Carlos Rodríguez para mañana 14 de octubre a las 2:00 PM en el Laboratorio de Física. Tema: Leyes de Newton.',
        fecha: '12 Oct 2025, 08:30 AM'
    },
    '3': {
        titulo: 'Tutoría no disponible',
        descripcion: 'El profesor Luis González no puede atender tu solicitud de tutoría de Álgebra Lineal para el 13 de octubre a las 4:00 PM. Te sugerimos solicitar otro horario disponible.',
        fecha: '12 Oct 2025, 07:15 AM'
    },
    '4': {
        titulo: 'Cambio de horario',
        descripcion: 'Tu tutoría de Química con la profesora Ana López ha sido reagendada. Nueva fecha: Viernes 18 de octubre, 3:00 PM. Misma ubicación: Laboratorio de Química 2.',
        fecha: '11 Oct 2025, 06:00 PM'
    },
    '5': {
        titulo: 'Material disponible',
        descripcion: 'El profesor Miguel Torres ha compartido material de estudio para tu próxima tutoría de Estadística. Puedes acceder al material en la sección "Mis Tutorías" -> "Material de estudio".',
        fecha: '11 Oct 2025, 03:20 PM'
    },
    '6': {
        titulo: 'Recordatorio del sistema',
        descripcion: 'Recuerda que puedes solicitar tutorías con hasta 3 días de anticipación. Para cancelar una tutoría, debes hacerlo con al menos 24 horas de anticipación.',
        fecha: '10 Oct 2025, 10:00 AM'
    }
};

// Variable para notificación seleccionada
let notificacionSeleccionada = null;

// Inicializar cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    inicializarNotificaciones();
});

// Inicializar eventos de las notificaciones
function inicializarNotificaciones() {
    const itemsNotificacion = document.querySelectorAll('.notification-item');
    
    itemsNotificacion.forEach(item => {
        const idNotificacion = item.getAttribute('data-id');
        
        if (notificaciones[idNotificacion]) {
            // Evento click
            item.addEventListener('click', function() {
                seleccionarNotificacion(idNotificacion, item);
            });
        }
    });
    
    console.log('Sistema de notificaciones para estudiante inicializado');
}

// Seleccionar notificación y mostrar detalles
function seleccionarNotificacion(id, elemento) {
    const notificacion = notificaciones[id];
    
    if (!notificacion) return;
    
    // Quitar selección anterior
    if (notificacionSeleccionada) {
        const notifAnterior = document.querySelector(`.notification-item[data-id="${notificacionSeleccionada}"]`);
        if (notifAnterior) {
            notifAnterior.classList.remove('selected');
        }
    }
    
    // Aplicar selección actual
    elemento.classList.add('selected');
    notificacionSeleccionada = id;
    
    // Mostrar detalles
    mostrarDetallesNotificacion(id, notificacion);
}

// Mostrar detalles de la notificación en el panel lateral
function mostrarDetallesNotificacion(id, notificacion) {
    // Ocultar mensaje de no selección
    document.querySelector('.no-selection').style.display = 'none';
    
    // Mostrar información
    document.getElementById('infoTitulo').textContent = notificacion.titulo;
    document.getElementById('infoDescripcion').textContent = notificacion.descripcion;
    document.getElementById('infoFecha').textContent = notificacion.fecha;
    
    // Mostrar panel de información
    document.getElementById('notificationInfo').style.display = 'block';
}

// Funciones de acción
function marcarComoLeida() {
    if (notificacionSeleccionada) {
        const elemento = document.querySelector(`.notification-item[data-id="${notificacionSeleccionada}"]`);
        if (elemento) {
            elemento.style.opacity = '0.7';
            elemento.classList.remove('selected');
        }

        // Resetear selección
        notificacionSeleccionada = null;
        document.querySelector('.no-selection').style.display = 'block';
        document.getElementById('notificationInfo').style.display = 'none';
    }
}

console.log('Sistema de notificaciones para estudiante listo');