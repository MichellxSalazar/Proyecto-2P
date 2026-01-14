const { createApp } = Vue;

createApp({
    data() {
        return {
            // Modelo para el formulario
            nuevaTutoria: {
                nombre: '',
                fecha: '',
                descripcion: '',
                materia: ''
            },
            // Datos almacenados
            listaTutorias: JSON.parse(localStorage.getItem('tutorias_docente')) || [],
            registroExitoso: false
        }
    },
    methods: {
        // Guarda la nueva tutoría en la lista
        registrarTutoria() {
            // Estructura los datos
            const registro = { ...this.nuevaTutoria, id: Date.now() };
            
            // Actualiza la lista y guarda en memoria local
            this.listaTutorias.unshift(registro);
            localStorage.setItem('tutorias_docente', JSON.stringify(this.listaTutorias));
            
            this.registroExitoso = true;
        },

        // Limpia el formulario para uno nuevo
        resetearFormulario() {
            this.nuevaTutoria = { nombre: '', fecha: '', descripcion: '', materia: '' };
            this.registroExitoso = false;
        },

        // Genera el archivo con formato estructurado
        descargarReporte() {
            if (this.listaTutorias.length === 0) return alert("No hay datos");

            const dataObj = {
                institucion: "ULEAM",
                tipo: "Reporte de Tutorías",
                registros: this.listaTutorias
            };

            const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'tutorias_docente.json';
            link.click();
        }
    }
}).mount('#app');