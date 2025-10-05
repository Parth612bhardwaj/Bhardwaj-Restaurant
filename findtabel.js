document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('reservationForm');
    const confirmation = document.getElementById('confirmationMessage');
    
    // Set min date to today for date input
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('resDate').setAttribute('min', today);

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop the default form submission

        // --- Basic Validation ---
        const date = document.getElementById('resDate').value;
        const time = document.getElementById('resTime').value;
        const guests = document.getElementById('resGuests').value;
        const name = document.getElementById('resName').value;
        const email = document.getElementById('resEmail').value;

        if (!date || !time || !guests || !name || !email) {
            alert("Please fill in all required fields (Date, Time, Guests, Name, Email).");
            return;
        }

        // --- Mock Confirmation Process (Front-End Only) ---
        
        // 1. Generate a mock confirmation reference
        const confRef = Math.floor(100000 + Math.random() * 900000);
        
        // 2. Populate confirmation message details
        document.getElementById('confDate').textContent = new Date(date).toLocaleDateString();
        document.getElementById('confTime').textContent = time;
        document.getElementById('confGuests').textContent = guests;
        document.getElementById('confEmail').textContent = email;
        document.getElementById('confRef').textContent = confRef;

        // 3. Hide the form and display the confirmation
        form.style.display = 'none';
        confirmation.classList.remove('confirmation-hidden');

        // In a real application, an AJAX request would be sent here
        // to a server to process the booking and save it to a database.
        console.log("Reservation Attempted:", {
            date: date,
            time: time,
            guests: guests,
            name: name,
            email: email,
            phone: document.getElementById('resPhone').value,
            notes: document.getElementById('resNotes').value
        });
    });
});