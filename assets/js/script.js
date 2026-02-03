//On crée une variable qui contient l'adresse du restaurant (l'API). 
// C'est là qu'on va aller chercher les produits.
const apiURL = "https://fakestoreapi.com/products";
 
//On récupère une boîte dans ta page web qui s'appelle "gallery". 
//C'est là qu'on va mettre tous les produits qu'on récupère.
const gallery = document.getElementById("gallery");
 
//Va à cette adresse et ramène-moi les infos !
fetch(apiURL)

//Le serveur revient avec un paquet fermé. Ici on dit :
// "Ouvre le paquet et transforme-le en quelque chose que je peux lire" 
// (le format JSON, c'est comme un texte organisé).
  .then(response => response.json())

//Maintenant que j'ai ouvert le paquet, je vais appeler ce qu'il y a dedans 
//'products' (les produits), et je vais faire quelque chose avec...
  .then(products => {

//Pour CHAQUE produit dans ma liste de produits, je vais faire ceci :
    products.forEach(product => {

//Dans ma boîte 'gallery', je vais ajouter du HTML (du code pour créer des éléments visibles)"
//Le += veut dire "ajoute à ce qui existe déjà
      gallery.innerHTML += `
        <div class="item">
          <img src="${product.image}">
          <h3>${product.title}</h3>
          <p>${product.price} €</p>
        </div>
      `;
    });
  })


  .catch(error => {
    console.error("Erreur API :", error);
  });