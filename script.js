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
// Appointment Booking System

const appointmentForm = document.querySelector('#appointmentForm');

if (appointmentForm) {

    const appointmentDate = document.querySelector('#appointmentDate');

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    appointmentDate.min = `${year}-${month}-${day}`;

    appointmentForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const selectedDate = appointmentDate.value;
        const selectedDay = Number(selectedDate.split('-')[2]);

        const visitorName = document.querySelector('#appointmentName').value;

        const selectedTime = document.querySelector('#appointmentTime').value;

        const feedback = document.querySelector('#appointmentFeedback');

        if (selectedDay < 1 || selectedDay > 15) {

            feedback.textContent =
                'عذراً، الحجز متاح من اليوم الأول إلى اليوم الخامس عشر فقط.';

            feedback.style.color = 'red';

            return;
        }

        feedback.textContent =
            `تم تسجيل طلب الحجز بنجاح، شكراً ${visitorName}.`;

        feedback.style.color = 'green';

        appointmentForm.reset();

    });
}
