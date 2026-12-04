document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".catalog-grid .card");
  const selectButtons = document.querySelectorAll(".select-item");
  const selectedItemSelect = document.getElementById("selectedItem");
  const orderSection = document.getElementById("order");
  const orderForm = document.getElementById("orderForm");
  const formFeedback = document.getElementById("formFeedback");
  const revealElements = document.querySelectorAll(".reveal");

  const nameInput = document.getElementById("clientName");
  const phoneInput = document.getElementById("clientPhone");
  const emailInput = document.getElementById("clientEmail");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 16) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  if (burger && nav) {
    burger.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      burger.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  selectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const itemName = btn.dataset.item;
      if (selectedItemSelect && itemName) {
        selectedItemSelect.value = itemName;
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 450);
      }
    });
  });

  function formatPhone(raw) {
    let digits = raw.replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") digits = "7" + digits;
    digits = digits.slice(0, 11);

    let formatted = "+7";
    if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
    if (digits.length >= 4) formatted += ")";
    if (digits.length > 4) formatted += " " + digits.slice(4, 7);
    if (digits.length > 7) formatted += "-" + digits.slice(7, 9);
    if (digits.length > 9) formatted += "-" + digits.slice(9, 11);
    return formatted;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      e.target.value = formatPhone(e.target.value);
      e.target.classList.remove("invalid");
    });
  }

  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s-]/g, "");
      e.target.classList.remove("invalid");
    });
  }

  if (emailInput) {
    emailInput.addEventListener("input", (e) => {
      e.target.classList.remove("invalid");
    });
  }

  function isValidName(value) {
    return /^[a-zA-Zа-яА-ЯёЁ][a-zA-Zа-яА-ЯёЁ\s-]{1,48}$/.test(value.trim());
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length !== 11) return false;
    if (digits[0] !== "7" && digits[0] !== "8") return false;
    if (/^(\d)\1{10}$/.test(digits)) return false;
    return true;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[a-zA-Zа-яА-ЯёЁ]{2,}$/.test(value.trim());
  }

  if (orderForm && formFeedback) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const item = selectedItemSelect ? selectedItemSelect.value : "";

      const errors = [];

      if (!isValidName(name)) {
        nameInput?.classList.add("invalid");
        errors.push("имя (минимум 2 буквы, без цифр)");
      } else {
        nameInput?.classList.remove("invalid");
      }

      if (!isValidPhone(phone)) {
        phoneInput?.classList.add("invalid");
        errors.push("корректный номер телефона (+7 (900) 000-00-00)");
      } else {
        phoneInput?.classList.remove("invalid");
      }

      if (!isValidEmail(email)) {
        emailInput?.classList.add("invalid");
        errors.push("действующий email (например, name@example.ru)");
      } else {
        emailInput?.classList.remove("invalid");
      }

      if (errors.length > 0) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Проверьте поля: укажите " + errors.join(", ") + ".";
        return;
      }

      formFeedback.className = "form-feedback success";
      formFeedback.textContent = `Спасибо, ${name}! Заявка на «${item}» принята. Администратор СШ №19 свяжется с вами по номеру ${phone} или на почту ${email}.`;
      orderForm.reset();
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});
