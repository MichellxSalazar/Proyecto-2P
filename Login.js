const { createApp } = Vue;

createApp({
    // Estructura de datos inicial
    data() {
        return {
            usuario: {
                email: '',
                password: '',
                rol: ''
            },
            // Carga datos previos del almacenamiento local
            registros: JSON.parse(localStorage.getItem("usuarios_login")) || []
        }
    },
    methods: {
        // Maneja la validación y acceso
        procesarLogin() {
            if (!this.validarCorreo(this.usuario.email)) {
                alert("Usa un correo institucional válido.");
                return;
            }

            // Guarda el intento de acceso en la lista
            const nuevoAcceso = {
                ...this.usuario,
                fechaAcceso: new Date().toLocaleString()
            };
            
            this.registros.push(nuevoAcceso);
            
            // Persistencia de datos en el navegador
            localStorage.setItem("usuarios_login", JSON.stringify(this.registros));

            alert("Acceso correcto. Redirigiendo...");
            
            // Control de rutas según el perfil
            if (this.usuario.rol === 'estudiante') {
                window.location.href = 'Dashboard_Estudiante.html';
            } else {
                window.location.href = 'Dashboard_Docente.html';
            }
        },

        // Verifica el formato de correo ULEAM
        validarCorreo(email) {
            const expReg = /^[a-zA-Z0-9._%+-]+@(live\.)?uleam\.edu\.ec$/i;
            return expReg.test(email);
        },

        // Crea un archivo descargable con los datos guardados
        exportarDatosJSON() {
            if (this.registros.length === 0) return alert("No hay datos.");
            
            const contenido = JSON.stringify(this.registros, null, 2);
            const blob = new Blob([contenido], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = 'registro_accesos.json';
            a.click();
            URL.revokeObjectURL(url);
        }
    }
}).mount('#app'); // Inicia la aplicación en el contenedor #app