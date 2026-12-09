import { Popup } from "./Popup.js";

export type FormSubmitHandler = (data: Record<string, string>) => void;

export class PopupWithForm extends Popup {
  private handleFormSubmit: FormSubmitHandler;
  private form: HTMLFormElement;
  private inputs: HTMLInputElement[];
  private submitButton: HTMLButtonElement;
  private submitButtonText: string;

  constructor(popupSelector: string, handleFormSubmit: FormSubmitHandler) {
    super(popupSelector);
    this.handleFormSubmit = handleFormSubmit;
    this.form = this.popup.querySelector(".popup__form") as HTMLFormElement;
    this.inputs = Array.from(this.form.querySelectorAll(".popup__input"));
    this.submitButton = this.form.querySelector(
      ".popup__button",
    ) as HTMLButtonElement;
    this.submitButtonText = this.submitButton.textContent;
  }

  private getInputValues(): Record<string, string> {
    const values: Record<string, string> = {};

    this.inputs.forEach((input) => {
      values[input.name] = input.value;
    });

    return values;
  }

  public renderLoading(isLoading: boolean, loadingText = "Guardando...") {
    if (isLoading) {
      this.submitButton.textContent = loadingText;
    } else {
      this.submitButton.textContent = this.submitButtonText;
    }
  }

  public setEventListeners() {
    super.setEventListeners();

    this.form.addEventListener("submit", (evt: SubmitEvent) => {
      evt.preventDefault();
      this.handleFormSubmit(this.getInputValues());
    });
  }

  public close() {
    super.close();
    this.form.reset();
  }
}
