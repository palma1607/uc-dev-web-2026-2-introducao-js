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
}

function createNewLine(guest){

    const listItems = document.getElementById("list-guests") 

    const line = document.createElement("li")
    line.innerHTML = guest.name + " : " + guest.item
    listItems.appendChild(line)
}

function createGuestObject(name, item){

    const guest = {
        "name" : name,
        "item": item
    }

    guests.push(guest)

    return guest
}
