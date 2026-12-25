"use strict";
const profileDialog = document.getElementById("profile-dialog");
const nicknameField = document.getElementById("profile-name");
function updateNickname() {
  const name = db.nickname || "Pelajar";
  document.getElementById("profile-label").textContent = name;
  document.getElementById("profile-initial").textContent = Array.from(name)[0].toLocaleUpperCase("id");
}
document.getElementById("profile-toggle").addEventListener("click", () => {
  nicknameField.value = db.nickname || "";
  profileDialog.showModal();
  nicknameField.focus();
});
document.getElementById("profile-close").addEventListener("click", () => profileDialog.close());
document.getElementById("profile-form").addEventListener("submit", e => {
  e.preventDefault();
  db.nickname = nicknameField.value.trim().slice(0,30);
  save(); updateNickname(); profileDialog.close();
});
updateNickname();
