let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')
const siteLogo = document.getElementById('site-logo')
const articleLinkImage = document.getElementById('article-link-image')
const contactIcons = document.querySelectorAll('.contact-icon')
const aboutClouds = document.querySelector('.clouds')
const homepageClouds = document.querySelector('.homepage-clouds')

const setThemeImages = (isDark) => {
    if (siteLogo) {
        siteLogo.src = isDark ? 'logo_white_200x134.png' : 'logo_355d69_200x134.png'
    }

    if (articleLinkImage) {
        articleLinkImage.src = isDark
            ? 'article_shortcut_36dp_FFFFFF_FILL0_wght400_GRAD0_opsz40.png'
            : 'article_shortcut_36dp_01184E_FILL0_wght400_GRAD0_opsz40.png'
    }

    contactIcons.forEach((icon) => {
        icon.src = isDark ? icon.dataset.darkSrc : icon.dataset.lightSrc
    })

    if (aboutClouds) {
        aboutClouds.src = isDark ? 'clouds_white_darkmode.png' : 'clouds_blue.png'
    }

    if (homepageClouds) {
        homepageClouds.src = isDark ? 'clouds_white_darkmode.png' : 'clouds_blue.png'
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

// ---- Shared click sound for interactive elements ----
const clickSound = new Audio('onclick_audio.wav')
clickSound.preload = 'auto'
clickSound.volume = 0.45

const playClickSound = () => {
    clickSound.pause()
    clickSound.currentTime = 0

    clickSound.play().catch(() => {
        // Some browsers block audio if it is not started by a user gesture.
    })
}

document.addEventListener('click', (event) => {
    const interactiveElement = event.target.closest(
        'a, button, input, select, textarea, summary, [role="button"]'
    )

    if (interactiveElement) playClickSound()
})

