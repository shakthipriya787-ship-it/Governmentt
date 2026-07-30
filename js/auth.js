document.addEventListener('DOMContentLoaded', function () {

  // ===== PASSWORD TOGGLE =====
  document.querySelectorAll('.toggle-password').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  });

  // ===== PASSWORD STRENGTH =====
  const pwdInput = document.getElementById('signupPassword');
  let strengthBar, strengthLabel;

  if (pwdInput) {
    strengthBar = document.createElement('div');
    strengthBar.className = 'password-strength';
    strengthBar.innerHTML = '<div class="password-strength-bar"><span></span></div><div class="password-strength-label"></div>';
    pwdInput.parentElement.after(strengthBar);

    const bar = strengthBar.querySelector('span');
    const label = strengthBar.querySelector('.password-strength-label');

    pwdInput.addEventListener('input', function () {
      const val = this.value;
      let score = 0;
      if (val.length >= 6) score += 25;
      if (val.length >= 10) score += 25;
      if (/[A-Z]/.test(val)) score += 20;
      if (/[a-z]/.test(val)) score += 10;
      if (/[0-9]/.test(val)) score += 10;
      if (/[^A-Za-z0-9]/.test(val)) score += 10;
      score = Math.min(score, 100);

      bar.style.width = score + '%';

      if (score < 30) {
        bar.style.background = '#e74c3c';
        label.textContent = 'Weak';
      } else if (score < 60) {
        bar.style.background = '#f39c12';
        label.textContent = 'Fair';
      } else if (score < 80) {
        bar.style.background = '#3498db';
        label.textContent = 'Good';
      } else {
        bar.style.background = '#10b981';
        label.textContent = 'Strong';
      }
    });
  }

  // ===== FIELD VALIDATION HELPERS =====
  function setError(field, message) {
    const group = field.closest('.form-group');
    if (!group) return;
    group.classList.add('error');
    group.classList.remove('success');
    const err = group.querySelector('.error-message');
    if (err) err.textContent = message;
  }

  function setSuccess(field) {
    const group = field.closest('.form-group');
    if (!group) return;
    group.classList.remove('error');
    group.classList.add('success');
    const err = group.querySelector('.error-message');
    if (err) err.textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[\d\s\-\+\(\)]{7,20}$/.test(phone);
  }

  // ===== LOGIN FORM =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const email = document.getElementById('loginEmail');
      if (!email.value.trim()) {
        setError(email, 'Email is required');
        valid = false;
      } else if (!/^[^\s@]+@gmail\.com$/.test(email.value.trim())) {
        setError(email, 'Email must end with @gmail.com');
        valid = false;
      } else {
        setSuccess(email);
      }

      const password = document.getElementById('loginPassword');
      if (!password.value) {
        setError(password, 'Password is required');
        valid = false;
      } else if (password.value.length < 5) {
        setError(password, 'Password must be at least 5 characters');
        valid = false;
      } else {
        setSuccess(password);
      }

      const role = document.getElementById('loginRole');
      if (!role.value) {
        setError(role, 'Please select a role');
        valid = false;
      } else {
        setSuccess(role);
      }

      if (valid) {
        const btn = loginForm.querySelector('.auth-submit');
        btn.textContent = 'Logging in...';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = 'Log In';
          btn.disabled = false;
          const name = email.value.trim().split('@')[0].replace(/[._-]/g, ' ');
          const user = {
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: email.value.trim(),
            role: role.value
          };
          localStorage.setItem('govUser', JSON.stringify(user));
          window.location.href = role.value === 'admin' ? 'dashboard-admin.html' : 'dashboard-user.html';
        }, 1500);
      }
    });

    document.getElementById('loginEmail').addEventListener('blur', function () {
      if (this.value.trim() && !/^[^\s@]+@gmail\.com$/.test(this.value.trim())) {
        setError(this, 'Email must end with @gmail.com');
      } else if (this.value.trim()) {
        setSuccess(this);
      }
    });

    document.getElementById('loginPassword').addEventListener('blur', function () {
      if (this.value && this.value.length < 5) {
        setError(this, 'Password must be at least 5 characters');
      } else if (this.value) {
        setSuccess(this);
      }
    });

    document.getElementById('loginRole').addEventListener('blur', function () {
      if (!this.value) {
        setError(this, 'Please select a role');
      } else {
        setSuccess(this);
      }
    });
  }

  // ===== SIGNUP FORM =====
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const fullName = document.getElementById('signupFullName');
      if (!fullName.value.trim()) {
        setError(fullName, 'Full name is required');
        valid = false;
      } else if (!/^[A-Za-z\s]+$/.test(fullName.value.trim())) {
        setError(fullName, 'Only alphabets are allowed');
        valid = false;
      } else {
        setSuccess(fullName);
      }

      const email = document.getElementById('signupEmail');
      if (!email.value.trim()) {
        setError(email, 'Email is required');
        valid = false;
      } else if (!/^[^\s@]+@gmail\.com$/.test(email.value.trim())) {
        setError(email, 'Email must end with @gmail.com');
        valid = false;
      } else {
        setSuccess(email);
      }

      const role = document.getElementById('signupRole');
      if (!role.value) {
        setError(role, 'Please select a role');
        valid = false;
      } else {
        setSuccess(role);
      }

      const password = document.getElementById('signupPassword');
      if (!password.value) {
        setError(password, 'Password is required');
        valid = false;
      } else if (password.value.length < 6) {
        setError(password, 'Password must be at least 6 characters');
        valid = false;
      } else {
        setSuccess(password);
      }

      const confirm = document.getElementById('signupConfirm');
      if (!confirm.value) {
        setError(confirm, 'Please confirm your password');
        valid = false;
      } else if (confirm.value !== password.value) {
        setError(confirm, 'Passwords do not match');
        valid = false;
      } else {
        setSuccess(confirm);
      }

      const terms = document.getElementById('agreeTerms');
      if (!terms.checked) {
        const group = terms.closest('.form-group');
        if (group) {
          group.classList.add('error');
          group.classList.remove('success');
          const err = group.querySelector('.error-message');
          if (err) err.textContent = 'You must agree to the terms';
        }
        valid = false;
      } else {
        const group = terms.closest('.form-group');
        if (group) {
          group.classList.remove('error');
          group.classList.add('success');
          const err = group.querySelector('.error-message');
          if (err) err.textContent = '';
        }
      }

      if (valid) {
        const btn = signupForm.querySelector('.auth-submit');
        btn.textContent = 'Creating account...';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = 'Create Account';
          btn.disabled = false;
          window.location.href = '404.html';
        }, 1500);
      }
    });

    // Real-time validation on blur for signup fields
    const signupFields = [
      { id: 'signupFullName', msg: 'Full name is required', type: 'name' },
      { id: 'signupEmail', msg: 'Email must end with @gmail.com', type: 'gmail' },
      { id: 'signupRole', msg: 'Please select a role' },
      { id: 'signupPassword', msg: 'Password must be at least 6 characters' },
      { id: 'signupConfirm', msg: 'Passwords do not match', type: 'confirm' }
    ];

    signupFields.forEach(function (field) {
      const el = document.getElementById(field.id);
      if (!el) return;
      el.addEventListener('blur', function () {
        if (!this.value.trim()) {
          if (field.type === 'confirm') return;
          setError(this, field.msg);
          return;
        }
        if (field.type === 'gmail' && !/^[^\s@]+@gmail\.com$/.test(this.value.trim())) {
          setError(this, field.msg);
          return;
        }
        if (field.type === 'name' && !/^[A-Za-z\s]+$/.test(this.value.trim())) {
          setError(this, 'Only alphabets are allowed');
          return;
        }
        if (field.type === 'phone' && !validatePhone(this.value.trim())) {
          setError(this, field.msg);
          return;
        }
        if (field.type === 'confirm') {
          const pwd = document.getElementById('signupPassword');
          if (this.value !== pwd.value) {
            setError(this, field.msg);
            return;
          }
        }
        setSuccess(this);
      });
    });
  }

});
