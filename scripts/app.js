const featured = document.querySelector('#featured-list');
const products = document.querySelector('#products-list');
const categories = document.querySelector('#category-filter');

const ids = new URLSearchParams(window.location.search);

async function fetchFeaturedProducts(){
    try{
        const res = await fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=3');
        const data = await res.json();

        document.querySelector('.placeholder-card').remove();
        for(let i in data){
            const product = data[i];

            const card = document.createElement('article');
            card.classList.add('card');

            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${product.images[0]}" alt="Loading" class="card-img">
                </div>
                <div class="card-content">
                    <span class="card-category">${product.category.name}</span>
                    <h3 class="card-title">${product.title}</h3>
                    <div class="card-footer">
                        <span class="card-price">R$ ${product.price}</span>
                        <a href="detail.html?id=${product.id}" class="btn-primary btn-small">Ver Detalhes</a>
                    </div>
                </div>
            `

            featured.appendChild(card);
        }
    }catch(er){
        throw Error(er);
    }
}

async function fetchCategories(){
    try{
        const res = await fetch('https://api.escuelajs.co/api/v1/categories?offset=0&limit=5');
        const data = await res.json();

        for(let i in data){
            const opt = document.createElement('option');
            opt.value = data[i].id;

            opt.innerHTML = data[i].name;

            categories.appendChild(opt);
        }
    }catch(er){
        throw Error(er);
    }
}

categories.addEventListener("change", (event) => {
    document.querySelectorAll('.card').forEach((card) => card.remove());
    fetchProducts(event.target.value);
});

async function fetchProducts(catId){
    try{
        let url;

        if(!catId){
            url = `https://api.escuelajs.co/api/v1/products`;
        }else{
            url = `https://api.escuelajs.co/api/v1/categories/${catId}/products`;
        }

        const res = await fetch(url);
        const data = await res.json();

        if(document.querySelector('.placeholder-card')){
            document.querySelector('.placeholder-card').remove();
        }

        for(let i in data){
            const product = data[i]

            const card = document.createElement('article');
            card.classList.add('card');

            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${product.images[0]}" alt="Loading" class="card-img">
                </div>
                <div class="card-content">
                    <span class="card-category">${product.category.name}</span>
                    <h3 class="card-title">${product.title}</h3>
                    <div class="card-footer">
                        <span class="card-price">R$ ${product.price}</span>
                        <a href="detail.html?id=${product.id}" class="btn-primary btn-small">Ver Detalhes</a>
                    </div>
                </div>
            `

            products.appendChild(card);
        }
    }catch(er){
        throw Error(er);
    }
}

async function getProductById(){
    try{
        const id = ids.get('id');
        
        const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const data = await res.json();

        document.querySelector('.detail-img').src = data.images[0];
        document.querySelector('.card-category').textContent = data.category.name;
        document.querySelector('h1').textContent = data.title;
        document.querySelector('.detail-price').textContent = `R$ ${data.price}`;
        document.querySelector('.detail-description').textContent = data.description;

    }catch(er){
        throw Error(er);
    }
}