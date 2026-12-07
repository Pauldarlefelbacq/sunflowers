export default class Menu {
<<<<<<< Updated upstream
  constructor() {
    this.header = document.querySelector('.header')
    this.menu = document.querySelector('.menu')
    this.toggler = document.querySelector('.header__toggler')

    this.html = document.querySelector('html')

    this.IS_OPEN = false

    this.start()
  }

  start() {
    this.toggler.addEventListener('click', () => {
      this.IS_OPEN = !this.IS_OPEN
      this.toggle()
    })

    this.setupDelays()
  }

  toggle() {
    if (this.IS_OPEN) {
      this.header.classList.add('--is-active')
      this.menu.classList.add('--is-active')
      window.lenis.stop()
    } else {
      this.header.classList.remove('--is-active')
      this.menu.classList.remove('--is-active')
      window.lenis.start()
    }
  }

  setupDelays() {
    this.rows = this.menu.querySelectorAll('.menu__row')
    let delay = 0.1
    this.rows.forEach((row, index) => {
      row.style.setProperty('--delay', `${delay}s`)
      delay += 0.065
    })
  }
}
=======
    constructor(){
        this.header = document.querySelector('.header')
        this.menu = document.querySelector('.menu')
        this.toggle = document.querySelector('.header__toggler')
        this.html = document.querySelector('html')

        this.isOpen = false

        this.start()
    }
    start() {
        this.toggle.addEventListener('click', ()=> {
            this.isOpen = !this.isOpen;
            this.toggler()
        })
        this.setupDelay()
    }
    toggler() {
        if (this.isOpen) {
            this.header.classList.add('--is-active')
            this.menu.classList.add('--is-active')
            window.lenis.stop()
        }else {
            this.header.classList.remove('--is-active')
            this.menu.classList.remove('--is-active')
            window.lenis.start()
        }
    }
    setupDelay() {
        this.rows = this.menu.querySelector('.menu__row')
        let delay = 0.1
        this.rows.forEach((row, index) => {
            row.style.setProperty('--delay', `${delay}s`)
            delay += 0.065
        });
    }
}
>>>>>>> Stashed changes
