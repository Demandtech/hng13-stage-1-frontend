"use strict";

const utcTime = document.querySelector('[data-testId="test-user-time"]');

const currentUtcTime = new Date().getTime();

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getUTCHours()).padStart(2, "0");
  const minutes = String(now.getUTCMinutes()).padStart(2, "0");
  const seconds = String(now.getUTCSeconds()).padStart(2, "0");
  const milliseconds = String(now.getUTCMilliseconds()).slice(0, 1);

  return `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

setInterval(() => {
  const currTime = getCurrentTime();
  utcTime.textContent = currTime;
}, 1);

const currentPath = window.location.pathname;

// Select all nav links
const navLinks = document.querySelectorAll(".side-nav a");

navLinks.forEach((link) => {
  if (link.getAttribute("href") === currentPath) {
    link.classList.add("active");
  }
});

const form = document.getElementById("contactForm");
const successMsg = document.getElementById("success");

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  // Clear previous errors
  ["name", "email", "subject", "message"].forEach((id) => {
    document.getElementById(id).classList.remove("error");
    document.getElementById("error-" + id).textContent = "";
  });

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (!name) {
    document.getElementById("error-name").textContent = "Full name is required";
    document.getElementById("name").classList.add("error");
    isValid = false;
  } else if (name.length > 100) {
    document.getElementById("error-name").textContent =
      "Name must be less than 100 characters";
    document.getElementById("name").classList.add("error");
    isValid = false;
  }

  if (!email) {
    document.getElementById("error-email").textContent = "Email is required";
    document.getElementById("email").classList.add("error");
    isValid = false;
  } else if (!validateEmail(email)) {
    document.getElementById("error-email").textContent =
      "Please enter a valid email address";
    document.getElementById("email").classList.add("error");
    isValid = false;
  } else if (email.length > 255) {
    document.getElementById("error-email").textContent =
      "Email must be less than 255 characters";
    document.getElementById("email").classList.add("error");
    isValid = false;
  }

  if (!subject) {
    document.getElementById("error-subject").textContent =
      "Subject is required";
    document.getElementById("subject").classList.add("error");
    isValid = false;
  } else if (subject.length > 200) {
    document.getElementById("error-subject").textContent =
      "Subject must be less than 200 characters";
    document.getElementById("subject").classList.add("error");
    isValid = false;
  }

  if (!message) {
    document.getElementById("error-message").textContent =
      "Message is required";
    document.getElementById("message").classList.add("error");
    isValid = false;
  } else if (message.length < 10) {
    document.getElementById("error-message").textContent =
      "Message must be at least 10 characters";
    document.getElementById("message").classList.add("error");
    isValid = false;
  } else if (message.length > 1000) {
    document.getElementById("error-message").textContent =
      "Message must be less than 1000 characters";
    document.getElementById("message").classList.add("error");
    isValid = false;
  }

  if (isValid) {
    console.log({ name, email, subject, message });
    form.reset();
    successMsg.style.display = "block";
    setTimeout(() => (successMsg.style.display = "none"), 5000);
  }
});

const fields = ["name", "email", "subject", "message"];

fields.forEach((id) => {
  const input = document.getElementById(id);
  input.addEventListener("input", () => validateField(id));
});

function validateField(id) {
  const value = document.getElementById(id).value.trim();
  const errorEl = document.getElementById("error-" + id);
  document.getElementById(id).classList.remove("error");
  errorEl.textContent = "";

  if (id === "name") {
    if (!value) {
      errorEl.textContent = "Full name is required";
      document.getElementById(id).classList.add("error");
    } else if (value.length > 100) {
      errorEl.textContent = "Name must be less than 100 characters";
      document.getElementById(id).classList.add("error");
    }
  }

  if (id === "email") {
    if (!value) {
      errorEl.textContent = "Email is required";
      document.getElementById(id).classList.add("error");
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      errorEl.textContent = "Please enter a valid email address";
      document.getElementById(id).classList.add("error");
    }
  }

  if (id === "subject") {
    if (!value) {
      errorEl.textContent = "Subject is required";
      inputEl.classList.add("error");
    } else if (value.length > 200) {
      errorEl.textContent = "Subject must be less than 200 characters";
      inputEl.classList.add("error");
    }
  }

  if (id === "message") {
    if (!value) {
      errorEl.textContent = "Message is required";
      inputEl.classList.add("error");
    } else if (value.length < 10) {
      errorEl.textContent = "Message must be at least 10 characters";
      inputEl.classList.add("error");
    } else if (value.length > 1000) {
      errorEl.textContent = "Message must be less than 1000 characters";
      inputEl.classList.add("error");
    }
  }
}
