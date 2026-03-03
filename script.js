let cart = []
function addToCart(name, price) {
    cart.push({name, price})
    updateCart();
}
function updateCart() {
    const list = document.getElementById('cart-items');
    const total = document.getElementById('cart-total');
    list.innerHTML = '';
    let sum = 0;
    cart. forEach(item => {
        list.innerHTML += '<li>K{item.name} - KK{item.price}</li>';
        sum += item.price;
    });
    total.textContent= sum;
}