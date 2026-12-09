document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('#qr-dialog');
  if (!dialog) return;

  document.querySelectorAll('.qr-zoom').forEach(button => {
    button.addEventListener('click', () => dialog.showModal());
  });
});
