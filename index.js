// Expresiones regulares (Regex)
const USERNAME_REGEX = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{1,16}$/;
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const PHONE_REGEX = /^[0-9]{7,15}$/;
const PASSWORD_REGEX = /^(?=.*[a-zA-Z])(?=.*[0-9]).{6,}$/;

// Selectores
const form = document.querySelector('#form');
const countries = document.querySelector('#countries');
const usernameInput = document.querySelector('#username');
const emailInput = document.querySelector('#email');
const phoneCode = document.querySelector('#phone-code');
const phoneInput = document.querySelector('#phone');
const passwordInput = document.querySelector('#password');
const confirmPasswordInput = document.querySelector('#confirm-password');
const formBtn = document.querySelector('#form-btn');

// Estados de validación
let usernameValidation = false;
let emailValidation = false;
let phoneValidation = false;
let passwordValidation = false;
let confirmPasswordValidation = false;
let countriesValidation = false;

// Función general de validación visual y habilitación del botón
const validation = (e, validation, element) => {
  // Busca el <p class="information"> dentro del .input-div padre
  const information = element.closest('.input-div').querySelector('.information');

  if (validation) {
    element.classList.add('correct');
    element.classList.remove('incorrect');
    if (information) information.classList.remove('show-information');
  } else {
    element.classList.add('incorrect');
    element.classList.remove('correct');
    if (information) information.classList.add('show-information');
  }

  // Habilita el botón solo si TODOS los campos son válidos
  if (
    usernameValidation &&
    emailValidation &&
    phoneValidation &&
    passwordValidation &&
    confirmPasswordValidation &&
    countriesValidation
  ) {
    formBtn.disabled = false;
  } else {
    formBtn.disabled = true;
  }
};

// Eventos en tiempo real
usernameInput.addEventListener('input', e => {
  usernameValidation = USERNAME_REGEX.test(e.target.value);
  validation(e, usernameValidation, usernameInput);
});

emailInput.addEventListener('input', e => {
  emailValidation = EMAIL_REGEX.test(e.target.value);
  validation(e, emailValidation, emailInput);
});

countries.addEventListener('input', e => {
  const optionSelected = [...e.target.children].find(option => option.selected);
  phoneCode.innerHTML = `+${optionSelected.value}`;
  countriesValidation = optionSelected.value !== '';
  countries.classList.add('correct');
  phoneCode.classList.add('correct');
  validation(e, countriesValidation, countries);
});

phoneInput.addEventListener('input', e => {
  phoneValidation = PHONE_REGEX.test(e.target.value);
  validation(e, phoneValidation, phoneInput);
});

passwordInput.addEventListener('input', e => {
  passwordValidation = PASSWORD_REGEX.test(e.target.value);
  validation(e, passwordValidation, passwordInput);

  // Revalida confirmar contraseña si ya se había escrito algo allí
  if (confirmPasswordInput.value !== '') {
    confirmPasswordValidation = passwordInput.value === confirmPasswordInput.value;
    validation(e, confirmPasswordValidation, confirmPasswordInput);
  }
});

confirmPasswordInput.addEventListener('input', e => {
  confirmPasswordValidation = passwordInput.value === e.target.value;
  validation(e, confirmPasswordValidation, confirmPasswordInput);
});

// Envío del formulario
form.addEventListener('submit', e => {
  e.preventDefault();

  const user = {
    username: usernameInput.value,
    email: emailInput.value,
    phone: `${phoneCode.innerHTML}${phoneInput.value}`,
    password: passwordInput.value
  };

  console.log('Usuario registrado:', user);
  alert(`¡Registro exitoso para ${user.username} (${user.phone})!`);

  // Reiniciar formulario y estilos
  form.reset();
  phoneCode.innerHTML = '+##';
  formBtn.disabled = true;
  [usernameInput, emailInput, countries, phoneCode, phoneInput, passwordInput, confirmPasswordInput].forEach(el => {
    el.classList.remove('correct', 'incorrect');
  });
  usernameValidation = emailValidation = phoneValidation = passwordValidation = confirmPasswordValidation = countriesValidation = false;
});