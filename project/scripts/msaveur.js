//declaration of the variable
const mainnav = document.querySelector('.navigation');
const hambutton = document.querySelector('#menu');

//add an even listener to the hide hamburger and show navigation
hambutton.addEventListener('click', () => {
    mainnav.classList.toggle('show');
    hambutton.classList.toggle('show');

});


const pastry = [
    {
        "title": "Chocolate Cake",
        "price": 3500,
        "goal": "A delicious chocolate cake perfect for chocolate lovers and special occasions.",
        "photoUrl": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        "title": "Croissant",
        "price": 500,
        "goal": "A buttery and flaky French pastry ideal for breakfast.",
        "photoUrl": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600"
    },
    {
        "title": "Pain au Chocolat",
        "price": 700,
        "goal": "A crispy pastry filled with rich melted chocolate.",
        "photoUrl": "https://images.unsplash.com/photo-1623334044303-241021148842?w=600"
    },
    {
        "title": "Strawberry Tart",
        "price": 2500,
        "goal": "A sweet and fresh tart topped with delicious strawberries.",
        "photoUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
    },
    {
        "title": "Vanilla Cupcake",
        "price": 1000,
        "goal": "A soft vanilla cupcake decorated with creamy frosting.",
        "photoUrl": "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600"
    },
    {
        "title": "Apple Pie",
        "price": 2000,
        "goal": "A homemade pastry filled with sweet apples and cinnamon.",
        "photoUrl": "https://www.errenskitchen.com/wp-content/uploads/2024/09/Old-Fashioned-Apple-Spice-Pie.jpg"
    },
    {
        "title": "Donut",
        "price": 800,
        "goal": "A soft and fluffy donut covered with sugar or chocolate.",
        "photoUrl": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
    },
    {
        "title": "Éclair",
        "price": 1200,
        "goal": "A light choux pastry filled with vanilla cream and topped with chocolate.",
        "photoUrl": "https://images.unsplash.com/photo-1612203985729-70726954388c?w=600"
    },
    {
        "title": "Cheesecake",
        "price": 3000,
        "goal": "A creamy cheesecake with a delicious biscuit base.",
        "photoUrl": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600"
    },
    {
        "title": "Madeleine",
        "price": 600,
        "goal": "A small, soft French cake perfect for tea time.",
        "photoUrl": "https://images.unsplash.com/photo-1519869325930-281384150729?w=600"
    }
]

function createPastryCard(filteredPastry) {

    const container = document.getElementById("pastryCard");

    container.innerHTML = "";

    filteredPastry.forEach(pastry => {

        const pastrycard = document.createElement("div");
        const pastryName = document.createElement("h2");
        const price = document.createElement("p");
        const goal = document.createElement("p");
        const image = document.createElement("img");
        const figure = document.createElement("figure");

        // Add content
        pastryName.textContent = pastry.title;
        price.innerHTML = `<span>Price:</span> ${pastry.price} FCFA`;
        goal.innerHTML = `<span>Description:</span> ${pastry.goal}`;

        // Add image attributes
        image.src = pastry.photoUrl;
        image.alt = `Photo of ${pastry.title}`;
        image.loading = "lazy";
        image.width = 300;
        image.height = 200;

        // Organize the elements
        figure.appendChild(image);

        pastrycard.appendChild(figure);
        pastrycard.appendChild(pastryName);
        pastrycard.appendChild(price);
        pastrycard.appendChild(goal);

        // Add a class for CSS styling
        pastrycard.classList.add("pastry-card");

        container.appendChild(pastrycard);

    });
}

createPastryCard(pastry);


