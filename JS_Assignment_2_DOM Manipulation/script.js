const btn = document.querySelector('.btn')
const output = btn.addEventListener('click', change)

function change(x) {
    x.preventDefault()

    const formStyle = document.getElementById('my-form')
    formStyle.style.background = 'red'

    const bodyStyle = document.querySelector('body')
    bodyStyle.classList.add('bg-dark')

    const changeHeader = document.getElementsByClassName('items')[0]
    const lastLi = changeHeader.lastElementChild
    lastLi.innerHTML = '<h1>Hello</h1>'

    btn.classList.add('clicked')
}

