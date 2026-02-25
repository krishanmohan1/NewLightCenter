document.getElementById('event-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const event = document.getElementById('event-type').value;
    const msg = document.getElementById('message').value;

    const whatsappMessage = `Hello New Light Centre! %0A%0A` +
        `*New Inquiry from Website*%0A` +
        `*Name:* ${name}%0A` +
        `*Phone:* ${phone}%0A` +
        `*Event:* ${event}%0A` +
        `*Details:* ${msg}`;

    window.open(`https://wa.me/919934976721?text=${whatsappMessage}`, '_blank');
});