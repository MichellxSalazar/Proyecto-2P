const { createApp } = Vue;

createApp({
    data() {
        return {
            // Carga tutorías del docente o usa una lista base por defecto
            tutoriasVisibles: JSON.parse(localStorage.getItem('tutorias_docente')) || [
                { nombre: "Nivelación de Cálculo", materia: "Matemáticas", fecha: "2025-10-20", descripcion: "Repaso de derivadas e integrales.", inscrito: false },
                { nombre: "Taller de Java", materia: "Programación", fecha: "2025-10-22", descripcion: "Configuración de entorno y objetos.", inscrito: false }
            ]
        }
    },
    methods: {
        inscribir(index) {
            // Cambia el estado de la tutoría seleccionada
            const t = this.tutoriasVisibles[index];
            t.inscrito = !t.inscrito;
            
            // Guarda la inscripción en el navegador
            localStorage.setItem('tutorias_estudiante', JSON.stringify(this.tutoriasVisibles));
            
            if(t.inscrito) {
                alert(`¡Genial! Te has inscrito en: ${t.nombre}`);
            }
        }
    },
    mounted() {
        // Al cargar, verifica si ya hay inscripciones guardadas
        const guardadas = JSON.parse(localStorage.getItem('tutorias_estudiante'));
        if (guardadas) {
            this.tutoriasVisibles = guardadas;
        }
    }
}).mount('#app');