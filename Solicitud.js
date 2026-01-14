const { createApp } = Vue;

createApp({
    data() {
        return {
            enviado: false,
            docenteSeleccionado: null,
            form: {
                docenteId: '',
                tema: '',
                fecha: '',
                mensaje: ''
            },
            // Lista de docentes (esto podría venir de una base de datos)
            docentes: [
                { id: 1, nombre: 'Ing. Marcos Vera', especialidad: 'Cálculo y Física', ubicación: 'Aula 204' },
                { id: 2, nombre: 'Dra. Elena Solís', especialidad: 'Programación Web', ubicación: 'Lab. Sistemas 1' },
                { id: 3, nombre: 'Lic. Ricardo Paz', especialidad: 'Base de Datos', ubicación: 'Cubiculo 12' }
            ]
        }
    },
    methods: {
        actualizarDocente() {
            this.docenteSeleccionado = this.docentes.find(d => d.id === this.form.docenteId);
        },
        enviarSolicitud() {
            // Creamos el registro de la solicitud
            const nuevaSolicitud = {
                ...this.form,
                docenteNombre: this.docenteSeleccionado.nombre,
                id: Date.now(),
                estado: 'pendiente'
            };

            // Guardamos en localStorage para que el docente pueda verla
            let solicitudes = JSON.parse(localStorage.getItem('solicitudes_tutoria')) || [];
            solicitudes.push(nuevaSolicitud);
            localStorage.setItem('solicitudes_tutoria', JSON.stringify(solicitudes));

            this.enviado = true;
        },
        resetForm() {
            this.form = { docenteId: '', tema: '', fecha: '', mensaje: '' };
            this.docenteSeleccionado = null;
            this.enviado = false;
        }
    }
}).mount('#app');