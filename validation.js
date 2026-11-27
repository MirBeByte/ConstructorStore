document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".order-form");

    if (!form) return;

    const fields = form.querySelectorAll(
        "input:not([type='hidden']):not([type='checkbox']), " +
        "select, textarea"
    );

    const delivery = form.querySelector("#delivery");
    const address = form.querySelector("#address");

    // Создание сообщений об ошибках
    fields.forEach(field => {
        const error = document.createElement("small");

        error.className = "validation-error";
        error.id = `${field.id}-error`;
        error.setAttribute("aria-live", "polite");

        field.insertAdjacentElement("afterend", error);
        field.setAttribute("aria-describedby", error.id);
    });

    // Проверка одного поля
    function validateField(field) {
        const value = field.value.trim();

        // Сбрасываем предыдущую пользовательскую ошибку
        field.setCustomValidity("");

        if (field.required && !value) {
            field.setCustomValidity("Поле обязательно для заполнения");
        }

        else if (field.id === "customer-name" &&
                 value.length < 2) {
            field.setCustomValidity(
                "Имя должно содержать минимум 2 символа"
            );
        }

        else if (field.id === "customer-email" &&
                 field.validity.typeMismatch) {
            field.setCustomValidity(
                "Введите корректный адрес электронной почты"
            );
        }

        else if (field.id === "customer-phone" &&
                 !/^\+7\d{10}$/.test(value)) {
            field.setCustomValidity(
                "Формат телефона: +79991234567"
            );
        }

        else if (field.id === "quantity" &&
                 (Number(value) < 1 || Number(value) > 10)) {
            field.setCustomValidity(
                "Количество должно быть от 1 до 10"
            );
        }

        else if (field.id === "address" &&
                 delivery.value !== "pickup" &&
                 value.length < 10) {
            field.setCustomValidity(
                "Введите адрес длиной не менее 10 символов"
            );
        }

        const error = document.getElementById(
            `${field.id}-error`
        );

        const isValid = field.checkValidity();

        error.textContent = isValid
            ? ""
            : field.validationMessage;

        field.classList.toggle("field-invalid", !isValid);

        field.setAttribute(
            "aria-invalid",
            String(!isValid)
        );

        return isValid;
    }

    // Адрес обязателен, кроме самовывоза
    function updateAddressRequirement() {
        address.required = delivery.value !== "pickup";
        validateField(address);
    }

    // Проверка при вводе
    fields.forEach(field => {
        field.addEventListener("input", () => {
            validateField(field);
        });

        field.addEventListener("change", () => {
            validateField(field);
        });
    });

    delivery.addEventListener(
        "change",
        updateAddressRequirement
    );

    // Проверка всей формы перед отправкой
    form.addEventListener("submit", event => {
        let isFormValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        const agreement = form.querySelector(
            "input[name='agreement']"
        );

        if (!agreement.checked) {
            isFormValid = false;
        }

        if (!isFormValid) {
            event.preventDefault();

            const firstInvalid = form.querySelector(
                ".field-invalid, :invalid"
            );

            firstInvalid?.focus();
        }
    });

    // Сброс сообщений
    form.addEventListener("reset", () => {
        setTimeout(() => {
            fields.forEach(field => {
                field.setCustomValidity("");
                field.classList.remove("field-invalid");
                field.setAttribute("aria-invalid", "false");

                document.getElementById(
                    `${field.id}-error`
                ).textContent = "";
            });

            address.required = true;
        }, 0);
    });
});