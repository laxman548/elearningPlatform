document.addEventListener('DOMContentLoaded', () => {
  // Change student name dynamically
  const studentNameElement = document.querySelector('.profile-card h2');
  const studentName = 'Laxman';
  
  if (studentNameElement) {
      studentNameElement.textContent = `Welcome Back, ${studentName}!`;
  }

  // --- New Lesson Page Logic ---
  const lockedTopics = document.querySelectorAll('.topic-card.locked');
  lockedTopics.forEach(topic => {
      topic.addEventListener('click', (e) => {
          const levelReq = topic.querySelector('.unlock-req').textContent;
          if (e.target.tagName !== 'BUTTON') {
              alert(`This topic is locked! You must ${levelReq} to proceed.`);
          }
      });
  });

 document.addEventListener('DOMContentLoaded', () => {
  const uploadPhoto = document.getElementById('uploadPhoto');
  const profileAvatar = document.getElementById('profileAvatar');

  uploadPhoto.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        profileAvatar.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
});
