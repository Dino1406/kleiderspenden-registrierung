document.addEventListener('DOMContentLoaded', function() {
    let currentStep = 1;
    const totalSteps = 5;

    let formData = {
        deliveryType: '',
        street: '',
        postal: '',
        city: '',
        clothingTypes: [],
        crisisArea: '',
        name: '',
        email: '',
        phone: ''
    };

    function showStep(step) {
        for (let i = 1; i <= totalSteps; i++) {
            document.getElementById('step' + i).style.display = 'none';
        }
        document.getElementById('step' + step).style.display = 'block';
        document.getElementById('prev-btn').style.display = step > 1 ? 'block' : 'none';
        document.getElementById('next-btn').style.display = step < totalSteps ? 'block' : 'none';
        document.getElementById('submit-btn').style.display = step === totalSteps ? 'block' : 'none';
    }

    document.getElementById('next-btn').addEventListener('click', function() {
        if (validateStep()) {
            if (currentStep === 1 && formData.deliveryType === 'store') {
                currentStep = 3;
            } else {
                currentStep++;
            }
            showStep(currentStep);
        }
    });

    document.getElementById('prev-btn').addEventListener('click', function() {
        if (currentStep === 3 && formData.deliveryType === 'store') {
            currentStep = 1;
        } else {
            currentStep--;
        }
        showStep(currentStep);
    });

    document.getElementById('donation-form').addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateStep()) {
            formData.name = document.getElementById('name').value;
            formData.email = document.getElementById('email').value;
            formData.phone = document.getElementById('phone').value;
            formData.timestamp = new Date().toLocaleString('de-DE');
            localStorage.setItem('donation-data', JSON.stringify(formData));
            window.location.href = 'confirmation.html';
        }
    });

    function validateStep() {
        clearErrors();

        if (currentStep === 1) {
            const delivery = document.querySelector('input[name="delivery-type"]:checked');
            if (!delivery) {
                showError('error-message', 'Bitte wähle eine Lieferart aus!');
                return false;
            }
            formData.deliveryType = delivery.value;
            return true;
        }

        if (currentStep === 2) {
            const street = document.getElementById('street').value.trim();
            const postal = document.getElementById('postal').value.trim();
            const city = document.getElementById('city').value.trim();

            if (!street) {
                document.getElementById('street-error').textContent = 'Bitte gib deine Straße ein!';
                return false;
            }
            if (!postal || postal.length !== 5 || isNaN(postal)) {
                document.getElementById('postal-error').textContent = 'Bitte gib eine gültige 5-stellige PLZ ein!';
                return false;
            }
            if (!postal.startsWith('12')) {
                document.getElementById('postal-error').textContent = 'Leider fahren wir nur in PLZ-Bereich 12***!';
                return false;
            }
            if (!city) {
                document.getElementById('city-error').textContent = 'Bitte gib eine Stadt ein!';
                return false;
            }
            formData.street = street;
            formData.postal = postal;
            formData.city = city;
            return true;
        }

        if (currentStep === 3) {
            const clothing = Array.from(document.querySelectorAll('input[name="clothing-type"]:checked')).map(el => el.value);
            if (clothing.length === 0) {
                document.getElementById('clothing-error').textContent = 'Bitte wähle mindestens eine Kleidungsart!';
                return false;
            }
            formData.clothingTypes = clothing;
            return true;
        }

        if (currentStep === 4) {
            const crisis = document.querySelector('input[name="crisis-area"]:checked');
            if (!crisis) {
                showError('error-message', 'Bitte wähle ein Krisengebiet aus!');
                return false;
            }
            formData.crisisArea = crisis.value;
            return true;
        }

        if (currentStep === 5) {
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const terms = document.getElementById('terms').checked;

            if (!name) {
                document.getElementById('name-error').textContent = 'Bitte gib deinen Namen ein!';
                return false;
            }
            if (!email || !email.includes('@')) {
                document.getElementById('email-error').textContent = 'Bitte gib eine gültige E-Mail ein!';
                return false;
            }
            if (!terms) {
                document.getElementById('terms-error').textContent = 'Bitte akzeptiere die Datenschutzerklärung!';
                return false;
            }
            return true;
        }

        return true;
    }

    function clearErrors() {
        document.querySelectorAll('.error').forEach(el => el.textContent = '');
        const errorBox = document.getElementById('error-message');
        errorBox.style.display = 'none';
        errorBox.textContent = '';
    }

    function showError(id, message) {
        const el = document.getElementById(id);
        el.textContent = message;
        el.style.display = 'block';
    }

    showStep(1);
});