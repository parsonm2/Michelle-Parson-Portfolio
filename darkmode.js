let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')
const siteLogo = document.getElementById('site-logo')
const portfolioMap = document.getElementById('portfolio-map-image')

const setThemeImages = (isDark) => {
    if (siteLogo) {
        siteLogo.src = isDark ? 'MP_logo-white-dark.png' : 'MPlogo_light.png'
    }

    if (portfolioMap) {
        portfolioMap.src = isDark
            ? 'world_dark.png'
            : 'world_light.png'
    }
}

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
    setThemeImages(true)

    if (themeSwitch) themeSwitch.setAttribute('aria-pressed', 'true')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
    setThemeImages(false)

    if (themeSwitch) themeSwitch.setAttribute('aria-pressed', 'false')
}

if (darkmode === "active") {
    enableDarkmode()
} else {
    disableDarkmode()
}

if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
        darkmode = localStorage.getItem('darkmode')
        darkmode !== "active" ? enableDarkmode() : disableDarkmode()
    })
}

