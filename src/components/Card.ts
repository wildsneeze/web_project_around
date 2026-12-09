import type { CardData } from "../utils/types.js";

export type HandleCardClick = (name: string, link: string) => void;
export type HandleCardAction = (card: Card) => void;

export interface CardHandlers {
  handleCardClick: HandleCardClick;
  handleLikeClick: HandleCardAction;
  handleDeleteClick: HandleCardAction;
}

export class Card {
  private id: string;
  private name: string;
  private link: string;
  private ownerId: string;
  private liked: boolean;
  private userId: string;
  private templateSelector: string;
  private handlers: CardHandlers;
  private element: HTMLElement;
  private title: HTMLElement;
  private image: HTMLImageElement;
  private likeButton: HTMLButtonElement;
  private deleteButton: HTMLButtonElement;

  constructor(
    data: CardData,
    userId: string,
    templateSelector: string,
    handlers: CardHandlers,
  ) {
    this.id = data._id;
    this.name = data.name;
    this.link = data.link;
    this.ownerId = data.owner;
    this.liked = data.isLiked;
    this.userId = userId;
    this.templateSelector = templateSelector;
    this.handlers = handlers;
    this.element = this.getTemplate();
    this.title = this.element.querySelector(".card__title") as HTMLElement;
    this.image = this.element.querySelector(".card__image") as HTMLImageElement;
    this.likeButton = this.element.querySelector(
      ".card__like-button",
    ) as HTMLButtonElement;
    this.deleteButton = this.element.querySelector(
      ".card__delete-button",
    ) as HTMLButtonElement;
  }

  private getTemplate(): HTMLElement {
    const cardTemplate = document.querySelector(
      this.templateSelector,
    ) as HTMLTemplateElement;
    const cardElement = cardTemplate.content
      .querySelector(".card")
      ?.cloneNode(true) as HTMLElement;
    return cardElement;
  }

  public generateCard(): HTMLElement {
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

  public getId(): string {
    return this.id;
  }

  public isLiked(): boolean {
    return this.liked;
  }

  public setLikeStatus(isLiked: boolean) {
    this.liked = isLiked;
    this.renderLike();
  }

  public removeCard() {
    this.element.remove();
  }

  private renderLike() {
    this.likeButton.classList.toggle("card__like-button_is-active", this.liked);
  }

  private setEventListeners() {
    this.likeButton.addEventListener("click", () =>
      this.handlers.handleLikeClick(this),
    );
    this.deleteButton.addEventListener("click", () =>
      this.handlers.handleDeleteClick(this),
    );
    this.image.addEventListener("click", () =>
      this.handlers.handleCardClick(this.name, this.link),
    );
  }
}
