/**
 * Contact Form, Copy-to-Clipboard & Toast Feedback Module
 */

// Global Toast Notification Helper
window.showToast = function(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconSvg = type === 'success' 
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

  toast.innerHTML = `
    ${iconSvg}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Copy Email Button Handler
  const copyEmailBtns = document.querySelectorAll('.btn-copy-email');
  copyEmailBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'isaivishal.work@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        window.showToast(`Copied email to clipboard: ${email}`, 'success');
      }).catch(() => {
        window.showToast(`Email: ${email}`, 'info');
      });
    });
  });

  // 2. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();
      const subject = document.getElementById('contact-subject')?.value.trim() || 'Portfolio Contact';
      const message = document.getElementById('contact-message')?.value.trim();

      if (!name || !email || !message) {
        window.showToast('Please fill in all required fields.', 'error');
        return;
      }

      // Prepare mailto fallback link
      const mailtoUrl = `mailto:isaivishal.work@gmail.com?subject=${encodeURIComponent(subject + ' - from ' + name)}&body=${encodeURIComponent(message + '\n\nSender: ' + name + ' (' + email + ')')}`;

      // Trigger mail client or display success confirmation
      window.showToast(`Thank you, ${name}! Opening mail draft...`, 'success');
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 700);

      contactForm.reset();
    });
  }

  // 3. Download vCard (Virtual Contact Card)
  const vcardBtn = document.getElementById('btn-download-vcard');
  if (vcardBtn) {
    vcardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const vcardData = `BEGIN:VCARD
VERSION:3.0
N:Vishal;Isai;;;
FN:Isai Vishal
TITLE:Computer Science Student & IoT / Full-Stack Developer
ORG:Lovely Professional University
EMAIL;TYPE=INTERNET,WORK:isaivishal.work@gmail.com
URL;TYPE=WORK:https://github.com/isaivishal
NOTE:Passionate about IoT, Web Development, and Tech Mentorship.
END:VCARD`;

      const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Isai_Vishal_Contact.vcf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.showToast('Downloaded Isai Vishal contact vCard!', 'success');
    });
  }
});
