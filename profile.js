/*
 * THAY THÔNG TIN TẠI ĐÂY — mở profile.js trong GitHub rồi nhấn Edit.
 * Sửa email và URL sau dấu hai chấm, giữ dấu nháy.
 */
window.BIO_PROFILE = {
  email: 'hello@example.com',
  socials: {
    linkedin: 'https://linkedin.com/',
    instagram: 'https://instagram.com/',
    github: 'https://github.com/duyqa04122009-debug'
  }
};

document.querySelectorAll('[data-social]').forEach((link) => {
  const url = window.BIO_PROFILE.socials[link.dataset.social];
  if (url) link.href = url;
});

document.querySelectorAll('[data-contact-email]').forEach((link) => {
  link.href = `mailto:${window.BIO_PROFILE.email}`;
  link.innerHTML = `${window.BIO_PROFILE.email} <span>↗</span>`;
});
