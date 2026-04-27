const orderForm = document.getElementById('order-form');
const formResponse = document.getElementById('form-response');

orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = event.target.name.value.trim();
  const email = event.target.email.value.trim();
  const message = event.target.message.value.trim();

  if (!name || !email || !message) {
    formResponse.textContent = 'Please complete all fields before sending your request.';
    formResponse.style.color = '#ffb703';
    return;
  }

  formResponse.textContent = `Thanks, ${name}! Your order request has been received. We will reach out at ${email} shortly.`;
  formResponse.style.color = '#34d399';

  event.target.reset();
});
