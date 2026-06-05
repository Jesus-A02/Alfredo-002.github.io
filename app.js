/* =============================================
   CAMBIAR FOTO DE PERFIL
   ============================================= */
const avatarWrapper = document.getElementById('avatarWrapper');
const avatarInput   = document.getElementById('avatarInput');
const profileImg    = document.getElementById('profileImg');

// Al hacer clic en la foto abre el selector de archivos
avatarWrapper.addEventListener('click', () => {
  avatarInput.click();
});

avatarInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (ev) => {
    profileImg.src = ev.target.result;

    // Guardar en localStorage para que persista al recargar
    localStorage.setItem('profilePhoto', ev.target.result);
  };
  reader.readAsDataURL(file);
});

// Restaurar foto guardada al cargar la página
const savedPhoto = localStorage.getItem('profilePhoto');
if (savedPhoto && profileImg) {
  profileImg.src = savedPhoto;
}


/* =============================================
   CAMBIAR IMAGEN DE PROYECTOS
   ============================================= */
document.querySelectorAll('.proj-img-input').forEach((input) => {
  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const targetId  = input.dataset.target;
    const container = document.getElementById(targetId);
    if (!container) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      // Poner la imagen como fondo y marcar con clase
      container.style.backgroundImage  = `url(${ev.target.result})`;
      container.style.backgroundSize   = 'cover';
      container.style.backgroundPosition = 'center';
      container.classList.add('has-img');

      // Guardar en localStorage
      localStorage.setItem(`proj_img_${targetId}`, ev.target.result);
    };
    reader.readAsDataURL(file);
  });
});

// Restaurar imágenes de proyectos al cargar
['proj-vialock', 'proj-api', 'proj-omnifun'].forEach((id) => {
  const saved = localStorage.getItem(`proj_img_${id}`);
  const el    = document.getElementById(id);
  if (saved && el) {
    el.style.backgroundImage    = `url(${saved})`;
    el.style.backgroundSize     = 'cover';
    el.style.backgroundPosition = 'center';
    el.classList.add('has-img');
  }
});


/* =============================================
   SOCIAL CARDS — color glow dinámico por red
   ============================================= */
document.querySelectorAll('.social-card').forEach((card) => {
  const color = card.dataset.color;
  if (color) {
    // Fondo con transparencia para el overlay hover
    card.style.setProperty('--social-color', hexToRgba(color, 0.25));
    // Ícono con el color de la red
    const icon = card.querySelector('.social-icon svg');
    if (icon) icon.style.color = color;
  }
});

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}


/* =============================================
   NAVBAR — resaltar link activo al hacer scroll
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav ul a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(`nav ul a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((sec) => observer.observe(sec));



