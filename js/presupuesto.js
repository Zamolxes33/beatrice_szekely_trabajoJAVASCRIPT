document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('presupuesto-form');
    const totalEl = document.getElementById('total');
    const enviarBtn = document.getElementById('enviar-btn');
    const resetBtn = document.getElementById('reset-btn');

    const precios = {
        familiar: 800,
        laboral: 900,
        herencias: 600,
        civil: 1200
    };

    function calcularTotal() {
        const producto = document.getElementById('producto').value;
        const plazo = parseInt(document.getElementById('plazo').value) || 1;
        const extras = Array.from(document.querySelectorAll('input[name="extras"]:checked'))
                            .reduce((sum, el) => sum + parseInt(el.value), 0);

        let subtotal = precios[producto] || 0;
        let descuento = Math.min((plazo - 1) * 0.05, 0.25);
        let total = (subtotal + extras) * (1 - descuento);

        totalEl.textContent = total.toFixed(2) + ' €';
        validarTodo();
    }

    function validarNombre() {
        const val = document.getElementById('nombre').value.trim();
        const error = document.getElementById('error-nombre');
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val) || val.length > 15 || val.length === 0) {
            error.textContent = 'Solo letras, máximo 15 caracteres';
            return false;
        }
        error.textContent = '';
        return true;
    }

    function validarApellidos() {
        const val = document.getElementById('apellidos').value.trim();
        const error = document.getElementById('error-apellidos');
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val) || val.length > 40 || val.length === 0) {
            error.textContent = 'Solo letras, máximo 40 caracteres';
            return false;
        }
        error.textContent = '';
        return true;
    }

    function validarTelefono() {
        const val = document.getElementById('telefono').value.trim();
        const error = document.getElementById('error-telefono');
        if (!/^\d{9}$/.test(val)) {
            error.textContent = 'Debe tener exactamente 9 dígitos';
            return false;
        }
        error.textContent = '';
        return true;
    }

    function validarEmail() {
        const val = document.getElementById('email').value.trim();
        const error = document.getElementById('error-email');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            error.textContent = 'Correo inválido';
            return false;
        }
        error.textContent = '';
        return true;
    }

    function validarTodo() {
        const valido = validarNombre() && validarApellidos() && validarTelefono() && validarEmail() &&
                       document.getElementById('producto').value !== '' &&
                       document.getElementById('privacidad').checked;
        enviarBtn.disabled = !valido;
    }

    // Eventos
    form.querySelectorAll('input, select').forEach(el => {
        el.addEventListener('input', () => {
            calcularTotal();
            validarTodo();
        });
    });

    // Validación al salir del campo
    ['blur'].forEach(evt => {
        document.getElementById('nombre').addEventListener(evt, validarNombre);
        document.getElementById('apellidos').addEventListener(evt, validarApellidos);
        document.getElementById('telefono').addEventListener(evt, validarTelefono);
        document.getElementById('email').addEventListener(evt, validarEmail);
    });

    resetBtn.addEventListener('click', () => {
        form.reset();
        totalEl.textContent = '0.00 €';
        enviarBtn.disabled = true;
        document.querySelectorAll('.error').forEach(e => e.textContent = '');
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!enviarBtn.disabled) {
            alert('Solicitud enviada correctamente. Te contactaremos pronto.');
            form.reset();
            calcularTotal();
        }
    });

    calcularTotal(); // Inicial
});
