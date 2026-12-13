function router() {
    const sections = document.querySelectorAll('#view section')
    const route = location.hash.split('/')[1] || 'home'
    const active = Array.from(sections).find(section =>
        section.id === route
    )
    if (!active) return

    for (const section of sections) {
        section.classList.toggle('hidden', section !== active)
        section.classList.remove('section-enter')
    }
    void active.offsetWidth
    active.classList.add('section-enter')

    for (const tab of document.querySelectorAll('nav a')) {
        tab.classList.toggle('tabs__item--selected', tab.hash === '#/' + active.id)
    }
    window.scrollTo(0, 0)
}

window.addEventListener('hashchange', router)
router()
