import type { FormConfig } from "../components/FormValidator.js";

export const defaultFormConfig: FormConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

export const apiBaseUrl = "https://around-api.es.tripleten-services.com/v1";
