import type {
  AvatarFormData,
  CardData,
  CardFormData,
  ProfileFormData,
  UserData,
} from "../utils/types.js";

export interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}

export class Api {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor({ baseUrl, headers }: ApiOptions) {
    this.baseUrl = baseUrl;
    this.headers = headers;
  }

  private async sendRequest<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: this.headers,
    });

    if (res.ok) {
      return await res.json();
    }

    throw new Error(`Error: ${res.status}`);
  }

  public async getUserInfo(): Promise<UserData> {
    return await this.sendRequest<UserData>("/users/me");
  }

  public async getInitialCards(): Promise<CardData[]> {
    return await this.sendRequest<CardData[]>("/cards/");
  }

  public async setUserInfo(data: ProfileFormData): Promise<UserData> {
    return await this.sendRequest<UserData>("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ name: data.name, about: data.about }),
    });
  }

  public async setAvatar(data: AvatarFormData): Promise<UserData> {
    return await this.sendRequest<UserData>("/users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify({ avatar: data.avatar }),
    });
  }

  public async addCard(data: CardFormData): Promise<CardData> {
    return await this.sendRequest<CardData>("/cards/", {
      method: "POST",
      body: JSON.stringify({ name: data.name, link: data.link }),
    });
  }

  public async deleteCard(cardId: string): Promise<void> {
    await this.sendRequest<void>(`/cards/${cardId}`, { method: "DELETE" });
  }

  public async changeLikeStatus(
    cardId: string,
    isLiked: boolean,
  ): Promise<CardData> {
    if (isLiked) {
      return await this.sendRequest<CardData>(`/cards/${cardId}/likes`, {
        method: "DELETE",
      });
    } else {
      return await this.sendRequest<CardData>(`/cards/${cardId}/likes`, {
        method: "PUT",
      });
    }
  }
}
