// i used the wrong class name
let allButtons = document.querySelectorAll('.menuBtn')

allButtons.forEach((button) => {
	button.addEventListener("click", () => {
		let itemName = button.dataset.name
		let itemPrice = parseFloat(button.dataset.price)

		addItem(itemName, itemPrice)
	})
})

let items = []

function addItem(name, price) {
	// forgot to push items as an object by mistake
	items.push({name, price})
	printReceipt()
}

function printReceipt() {
	let receipt = document.getElementById('receipt')
	let itemList = ""
	let total = 0

	items.forEach((item) => {
		itemList += `${item.name} - $${item.price}<br>`
		// i passed template literals to total by mistake
		total += item.price
	})

	receipt.innerHTML = itemList
	// i forgot to add the <br>
	receipt.innerHTML += `<br>total: $${total.toFixed(2)}`	
}




