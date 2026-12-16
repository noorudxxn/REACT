export function getUsers() {

    return JSON.parse(localStorage.getItem("users") || "[]");

}

export function saveUsers(users) {

    localStorage.setItem("users", JSON.stringify(users));

}

export function getCurrentUser() {

    return JSON.parse(localStorage.getItem("currentUser") || "null");

}

export function setCurrentUser(user) { 

    localStorage.setItem("currentUser", JSON.stringify(user));

}

export function logoutUser() {

    localStorage.removeItem("currentUser");

}

export function getUrls() {

    return JSON.parse(localStorage.getItem("urls") || "[]");

}

export function saveUrls(urls) {

    localStorage.setItem("urls", JSON.stringify(urls));

}

export function generateCode() {

    return Math.random().toString(36).substring(2, 8);

}