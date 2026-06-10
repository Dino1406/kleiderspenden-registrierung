window.addEventListener('DOMContentLoaded', function() {
    const data = JSON.parse(localStorage.getItem('donation-data'));

    if (!data) {
        window.location.href = 'index.html';
        return;
    }

    const clothingMap = {
        'shirts': 'T-Shirts und Hemden',
        'pants': 'Hosen und Jeans',
        'jackets': 'Jacken und Mäntel',
        'shoes': 'Schuhe',
        'underwear': 'Unterwäsche und Socken',
        'kids': 'Kinderkleidung'
    };

    const crisisMap = {
        'ukraine': '🇺🇦 Ukraine',
        'syria': '🇸🇾 Syrien',
        'venezuela': '🇻🇪 Venezuela',
        'afghanistan': '🇦🇫 Afghanistan',
        'yemen': '🇾🇪 Jemen',
        'somalia': '🇸🇴 Somalia'
    };

    const deliveryType = data.deliveryType === 'pickup' ?
        '🚐 Abholung' : '🏪 Übergabe an Geschäftsstelle';
    document.getElementById('delivery-type-display').textContent = deliveryType;

    const address = data.deliveryType === 'pickup' ?
        data.street + ', ' + data.postal + ' ' + data.city :
        'Hauptstraße 42, 12345 Berlin';
    document.getElementById('address-display').textContent = address;

    const clothing = data.clothingTypes.map(function(type) {
        return clothingMap[type];
    }).join(', ');
    document.getElementById('clothing-display').textContent = clothing;

    document.getElementById('crisis-display').textContent = crisisMap[data.crisisArea];
    document.getElementById('date-display').textContent = data.timestamp;
    document.getElementById('name-display').textContent = data.name;
    document.getElementById('email-display').textContent = data.email;

    document.getElementById('print-btn').addEventListener('click', function() {
        window.print();
    });

    setTimeout(function() {
        localStorage.removeItem('donation-data');
    }, 5000);
});