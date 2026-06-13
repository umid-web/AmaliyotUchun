let bars = document.querySelector('.fa-bars')
let modal = document.querySelector('.modal')
let boxes = document.querySelector('.card-wrp')
let input = document.querySelector('.search__input')
let korzina=document.querySelector('.fa-cart-plus')
let shoppingCard=document.querySelector('.shopping-card')
let back=document.querySelector('.fa-xmark')
let CardIcons=document.querySelectorAll('.card .fa-cart-shopping')
let productId = localStorage.getItem('id');


bars.addEventListener('click', () => {
    modal.classList.toggle('active')
})

korzina.addEventListener('click', ()=>{
    shoppingCard.classList.add('active')
})

back.addEventListener('click', ()=>{
    shoppingCard.classList.remove('active')
})



let data = [
    {
        id: 1,
        img: 'images/png/rasm.png',
        name: '3D Soft Curves',
        price: '100$',
    },
    {
        id: 2,
        img: 'images/png/1.png',
        name: '7D Robot Image',
        price: '50$',
    },
    {
        id: 3,
        img: 'images/png/rasm3.png',
        name: "Dolores beatae reiciendis facilis quod eos incidunt est molestiae",
        price: '70$',
    },
    {
        id: 4,
        img: 'images/png/rasm4.png',
        name: '7D Antivirus Image',
        price: '35$',
    },
    {
        id: 5,
        img: 'images/png/11.png',
        name: 'Vector Geometry dolor sit amet consectetur adipisicing elit. Dolores beatae reiciendis facilis quod eos incidunt est molestiae impedit rerum amet',
        price: '65$',
    },
   
    {
        id: 6,
        img: 'images/png/3.png',
        name: 'Liquid Glass Style Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores beatae reiciendis facilis quod eos incidunt est molestiae impedit rerum amet',
        price: '55$',
    },
    {
        id: 7,
        img: 'images/png/fd1.png',
        name: 'Neon City Light Style Lorem ipsum, dolor sit amet consectetur adipisicing elit.',
        price: '70$',
    },
    {
        id: 8,
        img: 'images/png/f1.png',
        name: 'Alica dolor sit amet consectetur adipisicing',
        price: '45$',
    },
];


function Getdata() {
    data.forEach((iteam) => {

        let card = document.createElement('a')
        card.href=`card.html?=${iteam.id}`
        
        card.classList.add('card')
        card.innerHTML = `
                  <img src=${iteam.img} alt="" class="card__img">
                    <h2 class="card__tit">${iteam.name.slice(0, 20)}</h2>
                    <div class="info">
                        <div class="info__about">
                            <img src="images/svg/Ellipse 3.svg" alt="" class="about__img">
                            <p class="price">${iteam.price}</p>
                            <i class="fa-solid fa-cart-shopping"></i>
                        </div>
`
card.onclick=()=>{
localStorage.setItem("id", iteam.id)
}
        boxes.append(card)
    })
}
Getdata()


input.addEventListener('input', () => {

    let inputValue = input.value.toLowerCase().trim()
    let NewData = data.filter(iteam => iteam.name.toLowerCase().trim().includes(inputValue))

    if (NewData.length>0) {
           boxes.innerHTML = ''
          NewData.forEach((iteam) => {
        let card = document.createElement('a')
        card.classList.add('card')
        card.innerHTML = `
                  <img src=${iteam.img} alt="" class="card__img">
                    <h2 class="card__tit">${iteam.name.slice(0, 25)}</h2>
                    <div class="info">
                        <div class="info__about">
                            <img src="images/svg/Ellipse 3.svg" alt="" class="about__img">
                            <p class="price">${iteam.price}</p>
                            <i class="fa-solid fa-cart-shopping"></i>
                        </div>
                        
`
    // card.querySelector('.fa-cart-shopping').addEventListener('click', (e) => {

    //   const imgSrc = iteam.img;
    //   const title = iteam.name;
    //   const price = iteam.price;

    //   addToCart(imgSrc, title, price);
    // });


        boxes.append(card)
    }) 
    }else if(inputValue===''){
   boxes.innerHTML = ''
   Getdata()
    }
})








