class Modal {
    constructor(){
        this._modal = document.getElementById('modal')
        this._modalBtn = document.getElementById('modal-btn')
        this.addEventListeners()
    }
    addEventListeners(){
        this._modalBtn.addEventListener('click', this.Open.bind(this))
        window.addEventListener('click', this.outsideClick.bind(this))
        document.addEventListener('closemodal', () => this.Close())
    }
    Open(){
        this._modal.style.display = 'block'
    }
    Close(){
        this._modal.style.display = 'none'
    }
    outsideClick(e){
        if(e.target === this._modal){
            this.Close()
        }
    }

}

export default Modal