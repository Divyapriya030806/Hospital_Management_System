// Page navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Store registered patients
let registeredPatients = [];

// Display patients list
function displayPatients() {
    const tbody = document.getElementById('patientsBody');
    tbody.innerHTML = '';
    
    if (registeredPatients.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-list">No patients registered yet</td></tr>';
        return;
    }
    
    registeredPatients.forEach(patient => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.contact}</td>
            <td>${patient.email}</td>
        `;
        tbody.appendChild(row);
    });
}

// Form validation
document.getElementById('patientForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value;
    const contact = document.getElementById('contact').value.trim();
    const email = document.getElementById('email').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(error => error.textContent = '');
    
    // Name validation
    if (!name || name.length < 2) {
        document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
        isValid = false;
    }
    
    // Age validation
    if (!age || age < 1 || age > 120) {
        document.getElementById('ageError').textContent = 'Age must be between 1 and 120';
        isValid = false;
    }
    
    // Contact validation
    const phoneRegex = /^\d{10}$/;
    if (!contact || !phoneRegex.test(contact)) {
        document.getElementById('contactError').textContent = 'Contact must be 10 digits';
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (isValid) {
        // Add patient to list
        registeredPatients.push({
            name: name,
            age: age,
            contact: contact,
            email: email
        });
        
        // Update display
        displayPatients();
        
        // Reset form
        this.reset();
    }
});

// Doctor schedule data
const doctorSchedule = [
    {
        name: 'Dr. Smith',
        specialization: 'Cardiology',
        schedule: {
            monday: '9:00 AM - 5:00 PM',
            tuesday: '9:00 AM - 5:00 PM',
            wednesday: 'Not Available',
            thursday: '9:00 AM - 5:00 PM',
            friday: '9:00 AM - 3:00 PM'
        }
    },
    {
        name: 'Dr. Johnson',
        specialization: 'Neurology',
        schedule: {
            monday: '10:00 AM - 6:00 PM',
            tuesday: 'Not Available',
            wednesday: '10:00 AM - 6:00 PM',
            thursday: '10:00 AM - 6:00 PM',
            friday: '10:00 AM - 4:00 PM'
        }
    },
    {
        name: 'Dr. Williams',
        specialization: 'Pediatrics',
        schedule: {
            monday: '8:00 AM - 4:00 PM',
            tuesday: '8:00 AM - 4:00 PM',
            wednesday: '8:00 AM - 4:00 PM',
            thursday: 'Not Available',
            friday: '8:00 AM - 2:00 PM'
        }
    },
    {
        name: 'Dr. Brown',
        specialization: 'Orthopedics',
        schedule: {
            monday: '9:00 AM - 5:00 PM',
            tuesday: '9:00 AM - 5:00 PM',
            wednesday: '9:00 AM - 5:00 PM',
            thursday: '9:00 AM - 5:00 PM',
            friday: 'Not Available'
        }
    },
    {
        name: 'Dr. Davis',
        specialization: 'Dermatology',
        schedule: {
            monday: 'Not Available',
            tuesday: '11:00 AM - 7:00 PM',
            wednesday: '11:00 AM - 7:00 PM',
            thursday: '11:00 AM - 7:00 PM',
            friday: '11:00 AM - 5:00 PM'
        }
    }
];

// Load doctor schedule
function loadDoctorSchedule() {
    const tbody = document.getElementById('scheduleBody');
    tbody.innerHTML = '';
    
    doctorSchedule.forEach(doctor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${doctor.name}</td>
            <td>${doctor.specialization}</td>
            <td class="${doctor.schedule.monday === 'Not Available' ? 'unavailable' : 'available'}">${doctor.schedule.monday}</td>
            <td class="${doctor.schedule.tuesday === 'Not Available' ? 'unavailable' : 'available'}">${doctor.schedule.tuesday}</td>
            <td class="${doctor.schedule.wednesday === 'Not Available' ? 'unavailable' : 'available'}">${doctor.schedule.wednesday}</td>
            <td class="${doctor.schedule.thursday === 'Not Available' ? 'unavailable' : 'available'}">${doctor.schedule.thursday}</td>
            <td class="${doctor.schedule.friday === 'Not Available' ? 'unavailable' : 'available'}">${doctor.schedule.friday}</td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadDoctorSchedule();
    displayPatients();
});