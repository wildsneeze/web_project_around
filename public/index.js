import { Api } from "./components/Api.js";
import { Card } from "./components/Card.js";
import { FormValidator } from "./components/FormValidator.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { apiBaseUrl, defaultFormConfig } from "./utils/constants.js";
const api = new Api({
    baseUrl: apiBaseUrl,
    headers: {
        authorization: "d981c4ac-9622-4a7a-bf3c-55c3b614146d",
        "Content-Type": "application/json",
    },
});
const editButton = document.querySelector(".profile__edit-button");
const addCardButton = document.querySelector(".profile__add-button");
const avatarButton = document.querySelector(".profile__avatar-button");
const profileForm = document.querySelector("#edit-profile-form");
const newCardForm = document.querySelector("#new-card-form");
const avatarForm = document.querySelector("#avatar-form");
const nameInput = profileForm.querySelector(".popup__input_type_name");
const aboutInput = profileForm.querySelector(".popup__input_type_description");
const profileValidator = new FormValidator(defaultFormConfig, profileForm);
const newCardValidator = new FormValidator(defaultFormConfig, newCardForm);
const avatarValidator = new FormValidator(defaultFormConfig, avatarForm);
const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    aboutSelector: ".profile__description",
    avatarSelector: ".profile__image",
});
let currentUserId = "";
const imagePopup = new PopupWithImage("#image-popup");
const confirmPopup = new PopupWithConfirmation("#confirm-popup");
function handleCardClick(name, link) {
    imagePopup.open(name, link);
}
async function handleLikeClick(card) {
    try {
        const updatedCard = await api.changeLikeStatus(card.getId(), card.isLiked());
        card.setLikeStatus(updatedCard.isLiked);
    }
    catch (err) {
        console.error(err);
    }
}
function handleDeleteClick(card) {
    confirmPopup.setSubmitAction(async () => {
        try {
            await api.deleteCard(card.getId());
            card.removeCard();
            confirmPopup.close();
        }
        catch (err) {
            console.error(err);
        }
    });
    confirmPopup.open();
}
function createCard(data) {
    const card = new Card(data, currentUserId, "#card-template", {
        handleCardClick,
        handleLikeClick,
        handleDeleteClick,
    });
    return card.generateCard();
}
const cardSection = new Section({
    items: [],
    renderer: (item) => {
        cardSection.addItem(createCard(item));
    },
}, ".cards__list");
async function submitForm(popup, sendRequest) {
    popup.renderLoading(true);
    try {
        await sendRequest();
        popup.close();
    }
    catch (err) {
        console.error(err);
    }
    finally {
        popup.renderLoading(false);
    }
}
const profilePopup = new PopupWithForm("#edit-popup", (data) => submitForm(profilePopup, async () => {
    const updatedUser = await api.setUserInfo({
        name: data.name,
        about: data.about,
    });
    userInfo.setUserInfo(updatedUser);
}));
const newCardPopup = new PopupWithForm("#new-card-popup", (data) => submitForm(newCardPopup, async () => {
    const newCard = await api.addCard({ name: data.name, link: data.link });
    cardSection.addItem(createCard(newCard));
}));
const avatarPopup = new PopupWithForm("#avatar-popup", (data) => submitForm(avatarPopup, async () => {
    const updatedUser = await api.setAvatar({ avatar: data.avatar });
    userInfo.setUserInfo(updatedUser);
}));
editButton.addEventListener("click", () => {
    const { name, about } = userInfo.getUserInfo();
    nameInput.value = name;
    aboutInput.value = about;
    profileValidator.resetValidation();
    profilePopup.open();
});
addCardButton.addEventListener("click", () => {
    newCardValidator.resetValidation();
    newCardPopup.open();
});
avatarButton.addEventListener("click", () => {
    avatarValidator.resetValidation();
    avatarPopup.open();
});
imagePopup.setEventListeners();
confirmPopup.setEventListeners();
profilePopup.setEventListeners();
newCardPopup.setEventListeners();
avatarPopup.setEventListeners();
profileValidator.enableValidation();
newCardValidator.enableValidation();
avatarValidator.enableValidation();
async function loadInitialData() {
    try {
        const [userData, initialCards] = await Promise.all([
            api.getUserInfo(),
            api.getInitialCards(),
        ]);
        userInfo.setUserInfo(userData);
        currentUserId = userData._id;
        cardSection.renderItems(initialCards);
    }
    catch (err) {
        console.error("Fallo al cargar datos iniciales:", err);
    }
}
loadInitialData();
