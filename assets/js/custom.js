document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const ratingDesignInput = document.getElementById("ratingDesign");
  const ratingUsabilityInput = document.getElementById("ratingUsability");
  const ratingContentInput = document.getElementById("ratingContent");
  const submitBtn = document.getElementById("submitBtn");
  const clearBtn = document.getElementById("clearBtn");
  const formOutput = document.getElementById("formOutput");

  const lettersOnlyRegex = /^[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const lithuanianPhoneRegex = /^\+370 6\d{2} \d{5}$/;

  const touched = {
    firstName: false,
    lastName: false,
    email: false,
    phone: false,
    address: false,
    ratingDesign: false,
    ratingUsability: false,
    ratingContent: false
  };

  function setFieldState(input, errorId, message, showError) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      if (showError) {
        input.classList.add("is-invalid-field");
        input.classList.remove("is-valid-field");
        errorEl.textContent = message;
      } else {
        input.classList.remove("is-invalid-field");
        input.classList.remove("is-valid-field");
        errorEl.textContent = "";
      }
      return false;
    }
    input.classList.remove("is-invalid-field");
    input.classList.add("is-valid-field");
    errorEl.textContent = "";
    return true;
  }

  function validateName(input, errorId, label, showError) {
    const value = input.value.trim();
    if (!value) {
      return setFieldState(input, errorId, label + " is required.", showError);
    }
    if (!lettersOnlyRegex.test(value)) {
      return setFieldState(input, errorId, label + " must contain letters only.", showError);
    }
    return setFieldState(input, errorId, "", showError);
  }

  function validateEmail(showError) {
    const value = emailInput.value.trim();
    if (!value) {
      return setFieldState(emailInput, "emailError", "Email address is required.", showError);
    }
    if (!emailRegex.test(value)) {
      return setFieldState(emailInput, "emailError", "Enter a valid email address.", showError);
    }
    return setFieldState(emailInput, "emailError", "", showError);
  }

  function validateAddress(showError) {
    const value = addressInput.value.trim();
    if (!value) {
      return setFieldState(addressInput, "addressError", "Address is required.", showError);
    }
    return setFieldState(addressInput, "addressError", "", showError);
  }

  function validateRating(input, errorId, showError) {
    const raw = input.value.trim();
    if (!raw) {
      return setFieldState(input, errorId, "Rating is required.", showError);
    }
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 1 || num > 10) {
      return setFieldState(input, errorId, "Enter a value from 1 to 10.", showError);
    }
    return setFieldState(input, errorId, "", showError);
  }

  function formatLithuanianPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (!digits) {
      return "";
    }
    if (digits.startsWith("370")) {
      digits = digits.slice(0, 11);
    } else if (digits.startsWith("86")) {
      digits = ("370" + digits.slice(1)).slice(0, 11);
    } else if (digits.startsWith("6")) {
      digits = ("370" + digits).slice(0, 11);
    } else {
      digits = digits.slice(0, 11);
    }

    let formatted = "+" + digits.slice(0, 3);
    if (digits.length > 3) {
      formatted += " " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
      formatted += " " + digits.slice(6, 11);
    }
    return formatted;
  }

  function validatePhone(showError) {
    const value = phoneInput.value.trim();
    if (!value) {
      return setFieldState(phoneInput, "phoneError", "Phone number is required.", showError);
    }
    if (!lithuanianPhoneRegex.test(value)) {
      return setFieldState(phoneInput, "phoneError", "Use Lithuanian format: +370 6xx xxxxx.", showError);
    }
    return setFieldState(phoneInput, "phoneError", "", showError);
  }

  function updateSubmitState() {
    const isFirstValid = validateName(firstNameInput, "firstNameError", "First name", touched.firstName);
    const isLastValid = validateName(lastNameInput, "lastNameError", "Last name", touched.lastName);
    const isEmailValid = validateEmail(touched.email);
    const isPhoneValid = validatePhone(touched.phone);
    const isAddressValid = validateAddress(touched.address);
    const isDesignValid = validateRating(ratingDesignInput, "ratingDesignError", touched.ratingDesign);
    const isUsabilityValid = validateRating(ratingUsabilityInput, "ratingUsabilityError", touched.ratingUsability);
    const isContentValid = validateRating(ratingContentInput, "ratingContentError", touched.ratingContent);

    submitBtn.disabled = !(
      isFirstValid &&
      isLastValid &&
      isEmailValid &&
      isPhoneValid &&
      isAddressValid &&
      isDesignValid &&
      isUsabilityValid &&
      isContentValid
    );
  }

  firstNameInput.addEventListener("input", function () {
    touched.firstName = true;
    updateSubmitState();
  });

  lastNameInput.addEventListener("input", function () {
    touched.lastName = true;
    updateSubmitState();
  });

  emailInput.addEventListener("input", function () {
    touched.email = true;
    updateSubmitState();
  });

  phoneInput.addEventListener("input", function () {
    touched.phone = true;
    phoneInput.value = formatLithuanianPhone(phoneInput.value);
    updateSubmitState();
  });

  addressInput.addEventListener("input", function () {
    touched.address = true;
    updateSubmitState();
  });

  ratingDesignInput.addEventListener("input", function () {
    touched.ratingDesign = true;
    updateSubmitState();
  });

  ratingUsabilityInput.addEventListener("input", function () {
    touched.ratingUsability = true;
    updateSubmitState();
  });

  ratingContentInput.addEventListener("input", function () {
    touched.ratingContent = true;
    updateSubmitState();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    Object.keys(touched).forEach(function (key) {
      touched[key] = true;
    });
    updateSubmitState();
    if (submitBtn.disabled) {
      return;
    }

    const formData = {
      firstName: firstNameInput.value.trim(),
      lastName: lastNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addressInput.value.trim(),
      ratingDesign: Number(ratingDesignInput.value),
      ratingUsability: Number(ratingUsabilityInput.value),
      ratingContent: Number(ratingContentInput.value)
    };

    console.log(formData);

    const average = (
      (formData.ratingDesign + formData.ratingUsability + formData.ratingContent) / 3
    ).toFixed(2);

    formOutput.innerHTML = "";

    const heading = document.createElement("h4");
    heading.textContent = "Submitted Contact Data";
    formOutput.appendChild(heading);

    const list = document.createElement("ul");
    list.className = "form-output-list";

    const rows = [
      "First name: " + formData.firstName,
      "Last name: " + formData.lastName,
      "Email: " + formData.email,
      "Phone number: " + formData.phone,
      "Address: " + formData.address,
      "Website Design (1-10): " + formData.ratingDesign,
      "Usability (1-10): " + formData.ratingUsability,
      "Content Quality (1-10): " + formData.ratingContent
    ];

    rows.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });

    formOutput.appendChild(list);

    const avgEl = document.createElement("p");
    avgEl.className = "form-output-average";
    avgEl.textContent = formData.firstName + " " + formData.lastName + ": " + average;
    formOutput.appendChild(avgEl);

    formOutput.classList.remove("d-none");
  });

  clearBtn.addEventListener("click", function () {
    form.reset();
    Object.keys(touched).forEach(function (key) {
      touched[key] = false;
    });

    const inputs = form.querySelectorAll(".form-control");
    inputs.forEach(function (input) {
      input.classList.remove("is-invalid-field");
      input.classList.remove("is-valid-field");
    });

    const errors = form.querySelectorAll(".field-error");
    errors.forEach(function (errorEl) {
      errorEl.textContent = "";
    });

    formOutput.innerHTML = "";
    formOutput.classList.add("d-none");
    submitBtn.disabled = true;
  });
});
