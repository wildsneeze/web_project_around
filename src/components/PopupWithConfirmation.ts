import { Popup } from "./Popup.js";

export type ConfirmAction = () => void;

export class PopupWithConfirmation extends Popup {
  private form: HTMLFormElement;
  private handleConfirm: ConfirmAction = () => {};

  constructor(popupSelector: string) {
    super(popupSelector);
    this.form = this.popup.querySelector(".popup__form") as HTMLFormElement;
  }

  public setSubmitAction(action: ConfirmAction) {
    this.handleConfirm = action;
  }

  public setEventListeners() {
    super.setEventListeners();

    this.form.addEventListener("submit", (evt: SubmitEvent) => {
      evt.preventDefault();
      this.handleConfirm();
    });
  }
}
