document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("exampleInputEmail1");
    const emailInput = document.getElementById("exampleFormControlInput1");
    const messageInput = document.getElementById("exampleFormControlTextarea1");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const inputs = [nameInput, emailInput, messageInput];
    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        document.getElementById("successMessage").textContent = "";
      });
    });

    let isValid = true;

    document.getElementById("errorName").textContent = "";
    document.getElementById("errorEmail").textContent = "";
    document.getElementById("errorMessage").textContent = "";

    nameInput.classList.remove("border-danger");
    emailInput.classList.remove("border-danger");
    messageInput.classList.remove("border-danger");

    if (name === "") {
      document.getElementById("errorName").textContent = "Внесете име.";
      nameInput.classList.add("border-danger");
      isValid = false;
    }

    if (email === "") {
      document.getElementById("errorEmail").textContent = "Внесете е-маил.";
      emailInput.classList.add("border-danger");
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      document.getElementById("errorEmail").textContent =
        "Внесете валиден е-маил.";
      emailInput.classList.add("border-danger");
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById("errorMessage").textContent =
        "Пораката треба да содржи најмалку 10 карактери.";
      messageInput.classList.add("border-danger");
      isValid = false;
    }

    if (isValid) {
      const successDiv = document.getElementById("successMessage");
      successDiv.textContent = "Пораката е успешно испратена!";
      event.target.reset();
    }
  });
