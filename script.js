// Accordion Logic for FAQ
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other active items
            const currentActive = document.querySelector('.faq-item.active');
            if (currentActive && currentActive !== item) {
                currentActive.classList.remove('active');
            }
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Form Submission Logic (WhatsApp Redirect)
    const checkoutForm = document.getElementById('checkoutForm');
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const nombre = document.getElementById('nombre').value;
            const ciudad = document.getElementById('ciudad').value;
            const direccion = document.getElementById('direccion').value;
            const cantidad = document.getElementById('cantidad').value;
            const mascota = document.getElementById('mascota').value;
            const observaciones = document.getElementById('observaciones').value;
            
            // Format WhatsApp Message
            let message = `¡Hola! Quiero hacer un pedido de *Huellitas Clean* 🐾\n\n`;
            message += `*Nombre:* ${nombre}\n`;
            message += `*Ciudad:* ${ciudad}\n`;
            message += `*Dirección:* ${direccion}\n`;
            message += `*Cantidad de Kits:* ${cantidad}\n`;
            message += `*Mascota:* ${mascota}\n`;
            
            if (observaciones.trim() !== '') {
                message += `*Observaciones:* ${observaciones}\n`;
            }
            
            message += `\n*Aprovechando la Promo de $19.900 con 2 esponjas GRATIS y Pago Contra Entrega.* 🚚🎁`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            
            // Demo WhatsApp number (Change this to the actual business number)
            const whatsappNumber = "573000000000"; // Example Colombian number
            
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Redirect to WhatsApp
            window.open(whatsappURL, '_blank');
        });
    }
});
