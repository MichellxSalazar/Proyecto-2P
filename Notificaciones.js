const { createApp } = Vue;

createApp({
    data() {
        return {
            seleccionada: null,
            listaNotificaciones: [
                {
                    id: 1,
                    titulo: 'Tutoría Confirmada',
                    descripcion: 'El Ing. Marcos Vera ha aceptado tu solicitud de tutoría para el tema "Cálculo Integral". Nos vemos el 20 de octubre a las 10:00 AM en el aula 204.',
                    fecha: '2025-10-12 09:30',
                    tipo: 'aceptada',
                    leida: false
                },
                {
                    id: 2,
                    titulo: 'Recordatorio de Sesión',
                    descripcion: 'No olvides tu tutoría de Programación hoy a las 15:00 PM. Recuerda llevar tu laptop con el entorno configurado.',
                    fecha: '2025-10-11 14:00',
                    tipo: 'recordatorio',
                    leida: true
                }
            ]
        }
    },
    methods: {
        seleccionarNotificacion(n) {
            this.seleccionada = n;
        },
        marcarLeida() {
            if (this.seleccionada) {
                this.seleccionada.leida = true;
                // Aquí podrías actualizar el localStorage para persistir el estado
                localStorage.setItem('notificaciones_estudiante', JSON.stringify(this.listaNotificaciones));
            }
        }
    },
    mounted() {
        // Cargar notificaciones guardadas si existen
        const guardadas = JSON.parse(localStorage.getItem('notificaciones_estudiante'));
        if (guardadas) {
            this.listaNotificaciones = guardadas;
        }
    }
}).mount('#app');