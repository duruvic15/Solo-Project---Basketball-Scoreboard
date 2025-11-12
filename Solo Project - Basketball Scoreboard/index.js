let homeEl = document.getElementById("home-el")

let guestEl = document.getElementById("guest-el")

let homeResult = 0

function hone() {
    console.log("Clicked")
    homeResult += 1
    homeEl.textContent = homeResult
}

function htwo() {
    homeResult += 2
    homeEl.textContent = homeResult
}

function hthree() {
    homeResult += 3
    homeEl.textContent = homeResult
}

let guestResult = 0

function gone() {
    guestResult += 1
    guestEl.textContent = guestResult   
}

function gtwo() {
    guestResult += 2
    guestEl.textContent = guestResult
}

function gthree() {
    guestResult += 3
    guestEl.textContent = guestResult
}