import type { ProfileFormData, UserData } from "../utils/types.js";

export interface UserInfoSelectors {
  nameSelector: string;
  aboutSelector: string;
  avatarSelector: string;
}

export class UserInfo {
  private nameElement: HTMLElement;
  private aboutElement: HTMLElement;
  private avatarElement: HTMLImageElement;

  constructor({ nameSelector, aboutSelector, avatarSelector }: UserInfoSelectors) {
    this.nameElement = document.querySelector(nameSelector) as HTMLElement;
    this.aboutElement = document.querySelector(aboutSelector) as HTMLElement;
    this.avatarElement = document.querySelector(
      avatarSelector,
    ) as HTMLImageElement;
  }

  public getUserInfo(): ProfileFormData {
    return {
      name: this.nameElement.textContent,
      about: this.aboutElement.textContent,
    };
  }

  public setUserInfo({ name, about, avatar }: UserData) {
    this.nameElement.textContent = name;
    this.aboutElement.textContent = about;
    this.avatarElement.src = avatar;
    this.avatarElement.alt = name;
  }
}
