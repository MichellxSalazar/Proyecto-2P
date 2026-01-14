const { createApp } = Vue;

createApp({
    data() {
        return {
            seleccionadaId: null,
            // Base de datos de notificaciones (JSON estructurado)
            listaNotificaciones: {
                '1': {
                    titulo: 'Solicitud: Cálculo Diferencial',
                    descripcion: 'María González solicita apoyo en el tema de Límites. Fecha: 15 Oct, 10:00 AM.',
                    fecha: 'Hoy, 09:45 AM',
                    requiereAceptacion: true,
                    estado: 'pendiente',
                    leida: false
                },
                '2': {
                    titulo: 'Tutoría Confirmada',
                    descripcion: 'Has aceptado la tutoría con Carlos Rodríguez sobre Leyes de Newton.',
                    fecha: 'Ayer, 08:30 AM',
                    requiereAceptacion: false,
                    estado: 'aceptada',
                    leida: true
                },
                '3': {
                    titulo: 'Mensaje del Sistema',
                    descripcion: 'Se ha habilitado el nuevo horario para exámenes del segundo parcial.',
                    fecha: '12 Oct, 07:15 PM',
                    requiereAceptacion: false,
                    estado: 'sistema',
                    leida: false
                }
            }
        }
    },
    computed: {
        // Retorna la notificación que el usuario seleccionó
        notifSeleccionada() {
            return this.listaNotificaciones[this.seleccionadaId] || null;
        }
    },
    methods: {
        seleccionar(id) {
            this.seleccionadaId = id;
        },
        marcarLeida() {
            if (this.notifSeleccionada) {
                this.notifSeleccionada.leida = true;
                alert("Notificación marcada como leída.");
            }
        },
        aceptar() {
            if (this.notifSeleccionada) {
                this.notifSeleccionada.estado = 'aceptada';
                this.notifSeleccionada.requiereAceptacion = false;
                this.notifSeleccionada.leida = true;
                alert("Has aceptado la solicitud de tutoría.");
            }
        },
        rechazar() {
            if (confirm("¿Seguro que deseas rechazar esta solicitud?")) {
                delete this.listaNotificaciones[this.seleccionadaId];
                this.seleccionadaId = null;
            }
        }
    }
}).mount('#app');