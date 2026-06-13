// DOM elements
const avatarInput = document.getElementById('formAvatar');
const fileUploadBox = document.getElementById('fileUploadBox');
const ticketAvatar = document.getElementById('ticketAvatar');
const ticketForm = document.getElementById('ticketForm');
const contactSection = document.getElementById('contact');
const successSection = document.getElementById('successSection');

// 1. Avatar upload preview
avatarInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    // Validate image type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      ticketAvatar.src = event.target.result;
      fileUploadBox.innerHTML = `<img src="${event.target.result}" style="width:60px;height:60px;border-radius:8px;object-fit:cover">`;
    };
    reader.readAsDataURL(file);
  }
});

// 2. Form submit → Generate ticket
ticketForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const github = document.getElementById('formGithub').value.trim();

  // Generate random 5-digit serial
  const serial = Math.floor(10000 + Math.random() * 90000);

  // Fill ticket with user data
  document.getElementById('ticketName').innerText = name;
  document.getElementById('displayHeaderName').innerText = name;
  document.getElementById('displayHeaderEmail').innerText = email;
  document.getElementById('ticketGithub').innerText = github.startsWith('@')? github : `@${github}`;
  document.getElementById('ticketSerial').innerText = `#${serial}`;

  // Default avatar if user didn't upload one
  if (!ticketAvatar.getAttribute('src') || ticketAvatar.src.includes('undefined')) {
    ticketAvatar.src = 'images/image-avatar.jpg';
  }

  // Hide form section, show ticket section
  contactSection.classList.add('hidden');
  successSection.classList.remove('hidden');

  // Scroll to ticket
  successSection.scrollIntoView({ behavior: 'smooth' });
});