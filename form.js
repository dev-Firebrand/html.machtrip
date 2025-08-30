console.log(document.body);

const form = document.getElementById('myForm')
const alertPlaceholder = document.getElementById('alertPlaceholder')
const togglePassword = document.getElementById('togglePassword')
const passwordInput = document.getElementById('password')
const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const eyeIcon = document.getElementById('eyeIcon')


function showAlert(message, type = 'danger'){
    alertPlaceholder.innerHTML =`
        <div class="alert alert-${type} alert-dismissable fade show text-center" role="alert">
            ${message}

            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}
form.addEventListener('submit', function(e){
    e.preventDefault();
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if(!fullName || !email || !password){
        showAlert("All fields are required")
    }else if(!email.match(emailPattern)){
        showAlert("Please enter a valid email", 'danger')
    }else if(!password.match(passwordPattern)){
        showAlert("Password must be at least 8 characters and contain uppercase, lowercase, number and special characters", 'danger')
    }else{
        showAlert("form submitted successfully", 'success');
        form.reset();
    }
})

//hide and show password
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type)

    if (type === 'text'){
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye')
    } else {
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    }

});

togglePassword.addEventListener('submit', function(e){

})

