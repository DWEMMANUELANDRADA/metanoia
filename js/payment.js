// Payment Gateway JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Elementos de la pasarela de pagos
    const startPaymentBtn = document.getElementById('startPayment');
    const paymentSection = document.getElementById('pasarela-pagos');
    const nextToStep2Btn = document.getElementById('nextToStep2');
    const backToStep1Btn = document.getElementById('backToStep1');
    const processPaymentBtn = document.getElementById('processPayment');
    const finishPaymentBtn = document.getElementById('finishPayment');
    
    if (!startPaymentBtn) return;
    
    let selectedPaymentMethod = null;
    
    // Iniciar proceso de pago
    startPaymentBtn.addEventListener('click', () => {
        // Ocultar sección actual y mostrar pasarela de pagos
        document.getElementById('inscripciones').style.display = 'none';
        paymentSection.style.display = 'block';
        
        // Scroll a la pasarela de pagos
        window.scrollTo({
            top: paymentSection.offsetTop - 80,
            behavior: 'smooth'
        });
        
        // Resetear pasarela
        resetPaymentGateway();
    });
    
    // Selección de método de pago
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            // Remover selección previa
            paymentMethods.forEach(m => m.classList.remove('selected'));
            
            // Seleccionar nuevo método
            method.classList.add('selected');
            selectedPaymentMethod = method.getAttribute('data-method');
            
            // Habilitar botón siguiente
            nextToStep2Btn.disabled = false;
        });
    });
    
    // Avanzar al paso 2
    nextToStep2Btn.addEventListener('click', () => {
        if (!selectedPaymentMethod) return;
        
        // Actualizar pasos
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.add('active');
        
        // Mostrar formulario correspondiente al método seleccionado
        document.getElementById('paymentStep1').style.display = 'none';
        document.getElementById('paymentStep2').style.display = 'block';
        
        const paymentMethodTitle = document.getElementById('paymentMethodTitle');
        const creditCardForm = document.getElementById('creditCardForm');
        const qrPayment = document.getElementById('qrPayment');
        const transferPayment = document.getElementById('transferPayment');
        
        // Ocultar todos los formularios primero
        creditCardForm.style.display = 'none';
        qrPayment.style.display = 'none';
        transferPayment.style.display = 'none';
        
        // Mostrar el formulario correspondiente
        if (selectedPaymentMethod === 'tarjeta' || selectedPaymentMethod === 'debito') {
            paymentMethodTitle.textContent = selectedPaymentMethod === 'tarjeta' ? 
                'Pago con Tarjeta Internacional' : 'Pago con Tarjeta de Débito';
            creditCardForm.style.display = 'block';
        } else if (selectedPaymentMethod === 'qr') {
            paymentMethodTitle.textContent = 'Pago con Código QR';
            qrPayment.style.display = 'block';
        } else if (selectedPaymentMethod === 'transferencia') {
            paymentMethodTitle.textContent = 'Transferencia Bancaria';
            transferPayment.style.display = 'block';
        }
    });
    
    // Volver al paso 1
    backToStep1Btn.addEventListener('click', () => {
        // Actualizar pasos
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step1').classList.add('active');
        
        // Mostrar paso 1
        document.getElementById('paymentStep2').style.display = 'none';
        document.getElementById('paymentStep1').style.display = 'block';
    });
    
    // Procesar pago
    processPaymentBtn.addEventListener('click', () => {
        // Validación básica para tarjetas
        if (selectedPaymentMethod === 'tarjeta' || selectedPaymentMethod === 'debito') {
            const cardNumber = document.getElementById('cardNumber').value;
            const cardExpiry = document.getElementById('cardExpiry').value;
            const cardCVC = document.getElementById('cardCVC').value;
            const cardName = document.getElementById('cardName').value;
            
            if (!cardNumber || !cardExpiry || !cardCVC || !cardName) {
                alert('Por favor completa todos los campos de la tarjeta');
                return;
            }
            
            // Validar formato de número de tarjeta
            const cleanedCardNumber = cardNumber.replace(/\s/g, '');
            if (cleanedCardNumber.length < 13 || cleanedCardNumber.length > 19) {
                alert('El número de tarjeta debe tener entre 13 y 19 dígitos');
                return;
            }
            
            // Validar fecha de expiración
            const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
            if (!expiryRegex.test(cardExpiry)) {
                alert('Formato de fecha de expiración inválido. Use MM/AA');
                return;
            }
            
            // Validar CVC
            const cvcRegex = /^[0-9]{3,4}$/;
            if (!cvcRegex.test(cardCVC)) {
                alert('CVC inválido. Debe tener 3 o 4 dígitos');
                return;
            }
        }
        
        // Simular procesamiento de pago
        processPaymentBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        processPaymentBtn.disabled = true;
        
        // Simular demora de procesamiento
        setTimeout(() => {
            // Actualizar pasos
            document.getElementById('step2').classList.remove('active');
            document.getElementById('step3').classList.add('active');
            
            // Mostrar paso 3
            document.getElementById('paymentStep2').style.display = 'none';
            document.getElementById('paymentStep3').style.display = 'block';
            
            // Actualizar método de pago confirmado
            let methodText = '';
            switch(selectedPaymentMethod) {
                case 'tarjeta': methodText = 'Tarjeta Internacional'; break;
                case 'debito': methodText = 'Tarjeta de Débito'; break;
                case 'qr': methodText = 'Código QR'; break;
                case 'transferencia': methodText = 'Transferencia Bancaria'; break;
            }
            document.getElementById('confirmedMethod').textContent = methodText;
            
            // Generar número de transacción aleatorio
            const transactionId = 'TXN-' + new Date().getFullYear() + '-' + 
                Math.floor(100000 + Math.random() * 900000);
            document.querySelector('.confirmation-summary p:nth-child(1)').innerHTML = 
                `<strong>Número de transacción:</strong> ${transactionId}`;
        }, 2000);
    });
    
    // Finalizar proceso de pago
    finishPaymentBtn.addEventListener('click', () => {
        alert('¡Gracias por tu inscripción! Este es un sistema de demostración. En una implementación real, se integraría con una pasarela de pagos real como Stripe, PayPal o una pasarela local boliviana.');
        
        // Regresar a la sección de inscripciones
        paymentSection.style.display = 'none';
        document.getElementById('inscripciones').style.display = 'block';
        
        // Resetear pasarela
        resetPaymentGateway();
        
        // Scroll a inscripciones
        window.scrollTo({
            top: document.getElementById('inscripciones').offsetTop - 80,
            behavior: 'smooth'
        });
    });
    
    // Función para resetear la pasarela
    function resetPaymentGateway() {
        // Resetear pasos
        document.getElementById('step1').classList.add('active');
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.remove('active');
        
        // Mostrar paso 1
        document.getElementById('paymentStep1').style.display = 'block';
        document.getElementById('paymentStep2').style.display = 'none';
        document.getElementById('paymentStep3').style.display = 'none';
        
        // Resetear selección
        paymentMethods.forEach(m => m.classList.remove('selected'));
        selectedPaymentMethod = null;
        nextToStep2Btn.disabled = true;
        
        // Resetear formularios
        const cardNumber = document.getElementById('cardNumber');
        const cardExpiry = document.getElementById('cardExpiry');
        const cardCVC = document.getElementById('cardCVC');
        const cardName = document.getElementById('cardName');
        
        if (cardNumber) cardNumber.value = '';
        if (cardExpiry) cardExpiry.value = '';
        if (cardCVC) cardCVC.value = '';
        if (cardName) cardName.value = '';
        
        // Resetear botón
        processPaymentBtn.innerHTML = 'Procesar Pago';
        processPaymentBtn.disabled = false;
    }
    
    // Formatear número de tarjeta
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formatted = '';
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) {
                    formatted += ' ';
                }
                formatted += value[i];
            }
            e.target.value = formatted.substring(0, 19);
        });
    }
    
    // Formatear fecha de expiración
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value.substring(0, 5);
            
            // Validar mes
            if (value.length >= 2) {
                const month = parseInt(value.substring(0, 2));
                if (month < 1 || month > 12) {
                    this.style.borderColor = 'var(--accent)';
                } else {
                    this.style.borderColor = '';
                }
            }
        });
    }
    
    // Validar CVC
    const cardCVCInput = document.getElementById('cardCVC');
    if (cardCVCInput) {
        cardCVCInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^0-9]/gi, '');
            e.target.value = value.substring(0, 4);
            
            // Validar longitud
            if (value.length < 3) {
                this.style.borderColor = 'var(--accent)';
            } else {
                this.style.borderColor = '';
            }
        });
    }
});