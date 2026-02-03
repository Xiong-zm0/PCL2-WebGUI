
let app_nav = "start";

let account_mode = "official";
let start_content = "news";

loadBeginStatus();

function loadBeginStatus() {
    app_nav = "start";
    
    account_mode = "official";
    start_content = "none";
}


// Navigation

navigator_buttons = [
    document.getElementById("navigation__start"),
    document.getElementById("navigation__download"),
    document.getElementById("navigation__setting"),
    document.getElementById("navigation__more"),
];

for (let nav_button of navigator_buttons) {
    nav_button.addEventListener("click", () => {
        app_nav = nav_button.id.substring("navigation__".length);
        refreshNavigation();
    });
}

function refreshNavigation() {
    for (let nav_button of navigator_buttons) {
        nav_button.setAttribute("aria-checked", nav_button.id == "navigation__" + app_nav);
    }
}


// start page

let account_mode_buttons = [
    document.getElementById("account-mode-button__official"),
    document.getElementById("account-mode-button__offline"),
];

let account_mode_pages = [
    document.getElementById("account-mode-page__official"),
    document.getElementById("account-mode-page__offline"),
];

for (let account_mode_button of account_mode_buttons) {
    account_mode_button.addEventListener("click", () => {
        account_mode = account_mode_button.id.substring("account-mode-button__".length);
        refreshAccountMode();
    });
}

refreshAccountMode();

function refreshAccountMode() {
    for (let account_mode_button of account_mode_buttons) {
        let is_chkecked = account_mode_button.id == "account-mode-button__" + account_mode;
        account_mode_button.setAttribute("aria-checked", is_chkecked);
    }

    for (let account_mode_page of account_mode_pages) {
        let is_chkecked = account_mode_page.id == "account-mode-page__" + account_mode;
        account_mode_page.setAttribute("display", is_chkecked);
    }
}
