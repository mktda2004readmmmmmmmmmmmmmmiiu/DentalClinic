// فتح وإغلاق قائمة التنقل في الشاشات الصغيرة
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
  });
}

// تحديث سنة حقوق النشر تلقائياً
document.querySelectorAll('.current-year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// تحقق بسيط من نموذج التواصل (لا يرسل البيانات إلى خادم)
const contactForm = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');

if (contactForm && feedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const visitorName = document.querySelector('#fullName').value.trim();
    feedback.textContent = `شكراً ${visitorName}، تم التحقق من النموذج تجريبياً. لم يتم إرسال البيانات فعلياً.`;
    contactForm.reset();
  });
}
