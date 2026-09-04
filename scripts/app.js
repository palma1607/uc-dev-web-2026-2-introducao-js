const guests = []

function onClickSaveButton(){
    
    // DOM - Document Object Model
    const inputName = document.getElementById("input-guest-name")
    const inputItem = document.getElementById("input-guest-bring")

    let name = inputName.value
    let item = inputItem.value

    inputItem.value = ""
    inputName.value = ""

    const guest = createGuestObject(name, item)

    createNewLine(guest)

    saveOnLocalStorage()
}

function createNewLine(guest){

    const listItems = document.getElementById("list-guests") 


    const buttonRemove = document.createElement("button")
    buttonRemove.innerText = "Remover"

    buttonRemove.addEventListener("click", function(){
        removeGuest(guest)
    })

    const line = document.createElement("li")
    line.innerHTML = guest.name + " : " + guest.item + " "

    line.appendChild(buttonRemove)

    listItems.appendChild(line)
}

function removeGuest(guest){



    
}

function createGuestObject(name, item){

    const guest = {
        "name" : name,
        "item": item
    }

    guests.push(guest)

    return guest
}

function loadFromLocalStorage(){
    const items = JSON.parse(localStorage.getItem("guests"))

    items.forEach(function(item){
        guests.push(item)
        createNewLine(item)
    })
}

function saveOnLocalStorage(){
    localStorage.setItem("guests", JSON.stringify(guests))
}