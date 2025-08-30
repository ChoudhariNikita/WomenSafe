function toggleSection(sectionId) {
  const sections = document.querySelectorAll('.standards');
  sections.forEach(section => {
      if (section.id === sectionId) {
          section.style.display = 'block';
      } else {
          section.style.display = 'none';
      }
  });
}

// Add event listeners to buttons
document.getElementById('streetHarassmentBtn').addEventListener('click', function () {
  toggleSection('streetHarassment');
});

document.getElementById('publicPlacesHarassmentBtn').addEventListener('click', function () {
  toggleSection('publicPlacesHarassment');
});

// Add event listeners for other buttons
document.getElementById('sexualAssaultBtn').addEventListener('click', function () {
  toggleSection('sexualAssault');
});

document.getElementById('workplaceHarassmentBtn').addEventListener('click', function () {
  toggleSection('workplaceHarassment');
});

document.getElementById('cyberHarassmentBtn').addEventListener('click', function () {
  toggleSection('cyberHarassment');
});

document.getElementById('domesticViolenceBtn').addEventListener('click', function () {
  toggleSection('domesticViolence');
});

document.getElementById('nriDomesticViolenceBtn').addEventListener('click', function () {
  toggleSection('nriDomesticViolence');
});

document.getElementById('marriageFraudBtn').addEventListener('click', function () {
  toggleSection('marriageFraud');
});

document.getElementById('humanTraffickingBtn').addEventListener('click', function () {
  toggleSection('humanTrafficking');
});

document.getElementById('ChildAbusebtn').addEventListener('click', function () {
  toggleSection('ChildAbuse');
});
