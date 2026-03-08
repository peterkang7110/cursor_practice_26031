(function () {
  'use strict';

  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  var contactForm = document.getElementById('contactForm');
  var navLinks = document.querySelectorAll('.nav-list a');

  // 모바일 네비게이션 토글
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('is-open');
      mainNav.classList.toggle('is-open');
      document.body.style.overflow = mainNav.classList.contains('is-open') ? 'hidden' : '';
    });

    // 링크 클릭 시 메뉴 닫기 (모바일)
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('is-open');
        mainNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // 스무스 스크롤 (앵커 링크)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Contact 폼 제출
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('name');
      var emailInput = document.getElementById('email');
      var messageInput = document.getElementById('message');
      var submitBtn = contactForm.querySelector('button[type="submit"]');

      var name = nameInput && nameInput.value.trim();
      var email = emailInput && emailInput.value.trim();
      var message = messageInput && messageInput.value.trim();

      if (!name || !email || !message) {
        alert('이름, 이메일, 메시지를 모두 입력해 주세요.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '전송 중...';

      setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = '보내기';
        contactForm.reset();
        alert('메시지가 전송되었습니다. 감사합니다!');
      }, 800);
    });
  }

  // 스크롤 시 헤더 배경
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(13, 13, 15, 0.95)';
      } else {
        header.style.background = 'rgba(13, 13, 15, 0.85)';
      }
    });
  }
})();
