let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')
const siteLogo = document.getElementById('site-logo')
const portfolioMap = document.getElementById('portfolio-map-image')
const articleLinkImage = document.getElementById('article-link-image')
const contactIcons = document.querySelectorAll('.contact-icon')
const aboutClouds = document.querySelector('.clouds')

const setThemeImages = (isDark) => {
    if (siteLogo) {
        siteLogo.src = isDark ? 'MP_logo-white-dark.png' : 'MPlogo_light.png'
    }

    if (portfolioMap) {
        const isDarkTheme = isDark

        portfolioMap.src = isDarkTheme
            ? 'world_dark_1350.webp'
            : 'world_light_1350.webp'

        portfolioMap.srcset = isDarkTheme
            ? 'world_dark_640.webp 640w, world_dark_1000.webp 1000w, world_dark_1350.webp 1350w, world_dark_2000.webp 2000w'
            : 'world_light_640.webp 640w, world_light_1000.webp 1000w, world_light_1350.webp 1350w, world_light_2000.webp 2000w'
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
        aboutClouds.src = isDark ? 'clouds_white_darkmode.png' : 'clouds_.png'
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

