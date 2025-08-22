
let nextButton = document.getElementById('next');
let prevButton = document.getElementById('prev');
let carousel = document.querySelector('.carousel');
let listHTML = document.querySelector('.carousel .list');
let seeMoreButtons = document.querySelectorAll('.seeMore');
let backButton = document.getElementById('back');

nextButton.onclick = function(){
    showSlider('next');
}
prevButton.onclick = function(){
    showSlider('prev');
}
let unAcceppClick;
const showSlider = (type) => {
    nextButton.style.pointerEvents = 'none';
    prevButton.style.pointerEvents = 'none';

    carousel.classList.remove('next', 'prev');
    let items = document.querySelectorAll('.carousel .list .item');
    if(type === 'next'){
        listHTML.appendChild(items[0]);
        carousel.classList.add('next');
    }else{
        listHTML.prepend(items[items.length - 1]);
        carousel.classList.add('prev');
    }
    clearTimeout(unAcceppClick);
    unAcceppClick = setTimeout(()=>{
        nextButton.style.pointerEvents = 'auto';
        prevButton.style.pointerEvents = 'auto';
    }, 2000)
}
seeMoreButtons.forEach((button) => {
    button.onclick = function(){
        carousel.classList.remove('next', 'prev');
        carousel.classList.add('showDetail');
    }
});
backButton.onclick = function(){
    carousel.classList.remove('showDetail');
}  













// Fonctionnalité du panier
document.addEventListener('DOMContentLoaded', function() {
    const cartIcon = document.querySelector('.cart-icon');
    const cartDropdown = document.querySelector('.cart-dropdown');
    const cartCount = document.querySelector('.cart-count');
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalAmount = document.querySelector('.total-amount');
    
    let cart = [];
    
    // Gestion de l'affichage du panier
    cartIcon.addEventListener('click', function(e) {
        e.stopPropagation();
        cartDropdown.style.display = cartDropdown.style.display === 'block' ? 'none' : 'block';
    });
    
    // Fermer le panier quand on clique ailleurs
    document.addEventListener('click', function() {
        cartDropdown.style.display = 'none';
    });
    
    // Empêcher la fermeture quand on clique dans le panier
    cartDropdown.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Ajout au panier
    document.querySelectorAll('.checkout button:first-child').forEach(button => {
        button.addEventListener('click', function() {
            const itemElement = this.closest('.item');
            const title = itemElement.querySelector('.title').textContent;
            const price = getPriceByTitle(title); // Fonction pour obtenir le prix
            const image = itemElement.querySelector('img').src;
            
            // Vérifier si l'article est déjà dans le panier
            const existingItem = cart.find(item => item.title === title);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    title: title,
                    price: price,
                    quantity: 1,
                    image: image
                });
            }
            
            updateCart();
            
            // Animation de confirmation
            cartIcon.classList.add('animate');
            setTimeout(() => {
                cartIcon.classList.remove('animate');
            }, 500);
        });
    });
    
    function getPriceByTitle(title) {
        // Vous pouvez définir des prix spécifiques pour chaque parfum
        const prices = {
            "Vintage Perfume": 89.99,
            "Rose Éternelle": 79.99,
            "Crystal Bloom": 85.99,
            "Black aura": 95.99,
            "Prada L'Homme": 120.99,
            "White Bloom": 75.99
        };
        return prices[title] || 79.99; // Prix par défaut
    }
    
    function updateCart() {
        // Mettre à jour le compteur
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Mettre à jour les articles
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    <div class="remove-item" data-title="${item.title}">Remove</div>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItemElement);
        });
        
        // Mettre à jour le total
        totalAmount.textContent = total.toFixed(2);
        
        // Gestion des boutons "Remove"
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const title = this.getAttribute('data-title');
                cart = cart.filter(item => item.title !== title);
                updateCart();
            });
        });
    }
    
    // Bouton Checkout
    document.querySelector('.checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Proceeding to checkout with ' + cart.reduce((total, item) => total + item.quantity, 0) + ' items.');
        // Redirection vers la page de paiement dans une vraie implémentation
    });
});