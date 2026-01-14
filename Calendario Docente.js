const { createApp } = Vue;

createApp({
    data() {
        return {
            meses: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
            diasSemana: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            mesActualIdx: new Date().getMonth(),
            anioActual: 2025,
            diaSeleccionado: new Date().getDate(),
            // Base de datos de eventos (formato estructurado)
            eventos: {
                '5': { titulo: 'Refuerzo Álgebra', materia: 'Matemáticas', hora: '10:00 AM', descripcion: 'Repaso de matrices' },
                '12': { titulo: 'Taller Circuitos', materia: 'Física', hora: '02:30 PM', descripcion: 'Leyes de Kirchhoff' },
                '18': { titulo: 'Examen Programación', materia: 'Sistemas', hora: '09:00 AM', descripcion: 'Evaluación unidad 2' }
            }
        }
    },
    computed: {
        mesActualNombre() {
            return this.meses[this.mesActualIdx];
        },
        eventoDelDia() {
            // Busca si el día seleccionado tiene un evento en nuestro JSON
            return this.eventos[this.diaSeleccionado] || null;
        }
    },
    methods: {
        cambiarMes(dir) {
            this.mesActualIdx += dir;
            if (this.mesActualIdx > 11) { this.mesActualIdx = 0; this.anioActual++; }
            if (this.mesActualIdx < 0) { this.mesActualIdx = 11; this.anioActual--; }
        },
        seleccionarDia(dia) {
            this.diaSeleccionado = dia;
        },
        tieneEvento(dia) {
            return !!this.eventos[dia];
        }
    },
    mounted() {
        // Al cargar, intentamos traer tutorías creadas en el Dashboard (JSON)
        const extras = JSON.parse(localStorage.getItem('tutorias_docente')) || [];
        extras.forEach(t => {
            // Extraemos el día de la fecha grabada (formato simple para el ejemplo)
            const diaExtraido = new Date(t.fecha).getDate();
            if (diaExtraido) {
                this.eventos[diaExtraido] = {
                    titulo: t.nombre,
                    materia: t.materia,
                    hora: 'Por definir',
                    descripcion: t.descripcion
                };
            }
        });
    }
}).mount('#app');