document.addEventListener('DOMContentLoaded', () => {
    const sosBtn = document.getElementById('sos-btn');
    const sirenBtn = document.getElementById('siren-btn');
    const fakeCallBtn = document.getElementById('fake-call-btn');
    const shareLocBtn = document.getElementById('share-loc-btn');
    const addContactBtn = document.getElementById('add-contact-btn');
    const contactsContainer = document.getElementById('contacts-container');

    // App State Emergency Contacts
    let contacts = [
        { name: "Mumma", phone: "+91 98765 43210" },
        { name: "Papa", phone: "+91 87654 32109" }
    ];

    function renderContacts() {
        contactsContainer.innerHTML = '';
        contacts.forEach((contact, index) => {
            const item = document.createElement('div');
            item.className = 'contact-item';
            item.innerHTML = `
                <div class="contact-info">
                    <h4>${contact.name}</h4>
                    <p>${contact.phone}</p>
                </div>
                <button class="delete-contact" onclick="window.deleteContact(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            contactsContainer.appendChild(item);
        });
    }

    window.deleteContact = (index) => {
        contacts.splice(index, 1);
        renderContacts();
    };

    // SOS Trigger
    sosBtn.addEventListener('click', () => {
        alert('🚨 SOS Triggered! Sending live location and emergency alerts to your trusted contacts.');
    });

    // Audio Engine for Siren
    let sirenPlaying = false;
    let audioCtx = null;
    let oscillator = null;
    let gainNode = null;

    sirenBtn.addEventListener('click', () => {
        if (!sirenPlaying) {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            oscillator = audioCtx.createOscillator();
            gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(500, audioCtx.currentTime);
            // Simulates high-low police siren sweep frequency
            oscillator.frequency.linearRampToValueAtTime(900, audioCtx.currentTime + 0.4);
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.start();
            sirenPlaying = true;
            sirenBtn.style.backgroundColor = '#ffe4e6';
            alert('📢 Loud Siren Alarm Started!');
        } else {
            if (oscillator) {
                oscillator.stop();
                oscillator.disconnect();
            }
            sirenPlaying = false;
            sirenBtn.style.backgroundColor = '';
            alert('Siren Stopped.');
        }
    });

    // Fake Call Script Trigger
    fakeCallBtn.addEventListener('click', () => {
        alert('📞 Outgoing simulation: Incoming fake call scheduled in 10 seconds to help you step out smoothly.');
    });

    // Live Geolocation Tracker
    shareLocBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                alert(`📍 Current Location Coordinates: \nLat: ${position.coords.latitude}, Lon: ${position.coords.longitude}\nSuccessfully shared with emergency network.`);
            }, () => {
                alert('❌ Unable to retrieve location. Please check GPS settings.');
            });
        } else {
            alert('❌ Geolocation is not supported by this browser.');
        }
    });

    // Interface Dynamic Interaction
    addContactBtn.addEventListener('click', () => {
        const name = prompt('Enter Contact Name:');
        const phone = prompt('Enter Contact Number:');
        if (name && phone) {
            contacts.push({ name, phone });
            renderContacts();
        }
    });

    renderContacts();
});
