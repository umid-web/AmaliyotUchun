let productId = localStorage.getItem('id');
let boxes = document.querySelector(".container");
let shoppingCard = document.querySelector('.shopping-card');


let data = [
    {
        id: 1,
        img: 'images/png/rasm.png',
        name: '3D Soft Curves molestiae quod eos incidunt est molestiae quod eos incidunt est molestiae molestiae quod eos incidunt est molestiae quod eos incidunt est molestiae',
        price: '100$'
    },
    {
        id: 2,
        img: 'images/png/1.png',
        name: '7D Robot Image quod eos incidunt est molestiae quod eos incidunt est molestiae quod eos incidunt est molestiae',
        price: '50$'
    },
    {
        id: 3,
        img: 'images/png/rasm3.png',
        name: "Dolores beatae reiciendis facilis quod eos incidunt est molestiae quod eos incidunt est molestiae quod eos incidunt est molestiae",
        price: '70$'
    },
    {
        id: 4,
        img: 'images/png/rasm4.png',
        name: '7D Antivirus Image',
        price: '35$'
    },
    {
        id: 5,
        img: 'images/png/11.png',
        name: 'Vector Geometry dolor sit amet molestiae quod eos incidunt est molestiae quod eos incidunt est molestiae',
        price: '65$'
    },
    {
        id: 6,
        img: 'images/png/3.png',
        name: 'Liquid Glass Style Lorem ipsum dolor sit amet molestiae quod eos incidunt est molestiae ',
        price: '55$'
    },
    {
        id: 7,
        img: 'images/png/fd1.png',
        name: 'Neon City Light Style Lorem dolor sit amet molestiae quod eos incidunt est molestiae  dolor sit amet molestiae quod eos incidunt est molestiae ',
        price: '70$'
    },
    {
        id: 8,
        img: 'images/png/f1.png',
        name: 'Alica dolor sit amet sit amet molestiae quod eos incidunt est molestiae ',
        price: '45$'
    },
];

productId = Number(productId);

let item = data.find(product => product.id === productId);

if (item) {
    let card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
         <img src="${item.img}" alt="" class="card__img">
                <h2 class="name">${item.name}</h2>
                <div class="info">
                    <p class="price">${item.price}</p>
                    <i class="fa-solid fa-cart-shopping"></i>
                </div>
    `;
    card.querySelector('.fa-cart-shopping').addEventListener('click', (e) => {
e.preventDefault()
localStorage.setItem("id", item.id)
    });

    boxes.appendChild(card);
} else {
    boxes.innerHTML = "<h2>Mahsulot topilmadi</h2>";
}


