export class UserInfo {
    constructor({ nameSelector, aboutSelector, avatarSelector }) {
        this.nameElement = document.querySelector(nameSelector);
        this.aboutElement = document.querySelector(aboutSelector);
        this.avatarElement = document.querySelector(avatarSelector);
    }
    getUserInfo() {
        return {
            name: this.nameElement.textContent,
            about: this.aboutElement.textContent,
        };
    }
    setUserInfo({ name, about, avatar }) {
        this.nameElement.textContent = name;
        this.aboutElement.textContent = about;
        this.avatarElement.src = avatar;
        this.avatarElement.alt = name;
    }
}
