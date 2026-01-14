const { createApp } = Vue;

createApp({
    data() {
        return {
            anioActual: 2025,
            mesActualIndice: 9, // Octubre
            meses: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
            diasSemana: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
            diaSeleccionado: null,
            eventoSeleccionado: null,
            // Carga tutorías del docente Y las inscripciones del estudiante
            misTutorias: []
        }
    },
    computed: {
        nombreMesActual() { return this.meses[this.mesActualIndice]; },
        diasEnMes() {
            return new Date(this.anioActual, this.mesActualIndice + 1, 0).getDate();
        }
    },
    methods: {
        cambiarMes(dir) {
            this.mesActualIndice += dir;
            if (this.mesActualIndice > 11) { this.mesActualIndice = 0; this.anioActual++; }
            if (this.mesActualIndice < 0) { this.mesActualIndice = 11; this.anioActual--; }
            this.diaSeleccionado = null;
            this.eventoSeleccionado = null;
        },
        tieneEvento(dia) {
            const fechaBusqueda = `${this.anioActual}-10-${dia.toString().padStart(2, '0')}`;
            return this.misTutorias.some(t => t.fecha === fechaBusqueda);
        },
        seleccionarDia(dia) {
            this.diaSeleccionado = dia;
            const fechaBusqueda = `${this.anioActual}-10-${dia.toString().padStart(2, '0')}`;
            this.eventoSeleccionado = this.misTutorias.find(t => t.fecha === fechaBusqueda);
        },
        cargarDatos() {
            // Intentamos cargar lo que el estudiante tiene inscrito
            const inscritas = JSON.parse(localStorage.getItem('tutorias_estudiante')) || [];
            // Solo mostramos en el calendario las que están marcadas como "inscrito"
            this.misTutorias = inscritas.filter(t => t.inscrito === true);
        }
    },
    mounted() {
        this.cargarDatos();
    }
}).mount('#app');