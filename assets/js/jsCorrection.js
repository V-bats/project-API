const gallery = document.getElementById("gallery")

async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products")
        allproducts = await response.json()
        console.log(allproducts);
        displayProducts(allproducts)       
    }catch(error){
        console.log(error);
        gallery.innerHTML = "<p>Erreur de chargement des produits. </p>"  
    }
}

function displayProducts(products) {
    gallery.innerHTML = products.map(product => 
        `<div class="card">
         <img src="${product.image}"  alt="${product.image}">
        <h3> ${product.title}</h3>
        <p>${product.price}</p>
        </div>`).join('')
}

fetchProducts()

const btnFiltrer = document.getElementById ("filtrer")

