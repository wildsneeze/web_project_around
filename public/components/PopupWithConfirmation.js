import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this.handleConfirm = () => { };
        this.form = this.popup.querySelector(".popup__form");
    }
    setSubmitAction(action) {
        this.handleConfirm = action;
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", (evt) => {
            evt.preventDefault();
            this.handleConfirm();
        });
    }
}
