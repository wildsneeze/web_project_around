export class Card {
    constructor(data, userId, templateSelector, handlers) {
        this.id = data._id;
        this.name = data.name;
        this.link = data.link;
        this.ownerId = data.owner;
        this.liked = data.isLiked;
        this.userId = userId;
        this.templateSelector = templateSelector;
        this.handlers = handlers;
        this.element = this.getTemplate();
        this.title = this.element.querySelector(".card__title");
        this.image = this.element.querySelector(".card__image");
        this.likeButton = this.element.querySelector(".card__like-button");
        this.deleteButton = this.element.querySelector(".card__delete-button");
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.templateSelector);
        const cardElement = cardTemplate.content
            .querySelector(".card")
            ?.cloneNode(true);
        return cardElement;
    }
    generateCard() {
        this.title.textContent = this.name;
        this.image.src = this.link;
        this.image.alt = this.name;
        this.renderLike();
        if (this.ownerId !== this.userId) {
            this.deleteButton.remove();
        }
        this.setEventListeners();
        return this.element;
    }
    getId() {
        return this.id;
    }
    isLiked() {
        return this.liked;
    }
    setLikeStatus(isLiked) {
        this.liked = isLiked;
        this.renderLike();
    }
    removeCard() {
        this.element.remove();
    }
    renderLike() {
        this.likeButton.classList.toggle("card__like-button_is-active", this.liked);
    }
    setEventListeners() {
        this.likeButton.addEventListener("click", () => this.handlers.handleLikeClick(this));
        this.deleteButton.addEventListener("click", () => this.handlers.handleDeleteClick(this));
        this.image.addEventListener("click", () => this.handlers.handleCardClick(this.name, this.link));
    }
}
