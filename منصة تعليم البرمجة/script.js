
function showSection(id) {
  document.querySelectorAll('.code-section').forEach(section => {
    section.style.display = 'none';
  });
  document.getElementById(id).style.display = 'block';
}

function searchCommands() {
  let query = document.getElementById('search').value.toLowerCase();
  // مستقبلاً يمكن إضافة فلترة أو إبراز النتائج
}

function copyCode(btn) {
  const textarea = btn.parentElement.previousElementSibling;
  textarea.select();
  document.execCommand("copy");
  alert("تم نسخ الكود!");
}

function runCode(btn) {
  const textarea = btn.parentElement.previousElementSibling;
  const iframe = btn.parentElement.nextElementSibling;
  iframe.srcdoc = textarea.value;
}
