export class Api {
    constructor({ baseUrl, headers }) {
        this.baseUrl = baseUrl;
        this.headers = headers;
    }
    async sendRequest(endpoint, options = {}) {
        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            ...options,
            headers: this.headers,
        });
        if (res.ok) {
            return await res.json();
        }
        throw new Error(`Error: ${res.status}`);
    }
    async getUserInfo() {
        return await this.sendRequest("/users/me");
    }
    async getInitialCards() {
        return await this.sendRequest("/cards/");
    }
    async setUserInfo(data) {
        return await this.sendRequest("/users/me", {
            method: "PATCH",
            body: JSON.stringify({ name: data.name, about: data.about }),
        });
    }
    async setAvatar(data) {
        return await this.sendRequest("/users/me/avatar", {
            method: "PATCH",
            body: JSON.stringify({ avatar: data.avatar }),
        });
    }
    async addCard(data) {
        return await this.sendRequest("/cards/", {
            method: "POST",
            body: JSON.stringify({ name: data.name, link: data.link }),
        });
    }
    async deleteCard(cardId) {
        await this.sendRequest(`/cards/${cardId}`, { method: "DELETE" });
    }
    async changeLikeStatus(cardId, isLiked) {
        if (isLiked) {
            return await this.sendRequest(`/cards/${cardId}/likes`, {
                method: "DELETE",
            });
        }
        else {
            return await this.sendRequest(`/cards/${cardId}/likes`, {
                method: "PUT",
            });
        }
    }
}
