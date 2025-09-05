const catagoryConatiner = document.getElementById('category-container');
const newsContainer = document.getElementById('news-container');
const bookmarkContainer = document.getElementById('bookmark-container');
const bookmarkCounter = document.getElementById('bookmark-counter');
const detailsContainer = document.getElementById('details-container');

//load catagory
const loadcategory = () => {
    fetch('https://news-api-fs.vercel.app/api/categories')
        .then(res => res.json())
        .then(data => displayCatagory(data.categories));
}
const displayCatagory = (cats) => {
    cats.forEach(cat => {
        catagoryConatiner.innerHTML += `<li class="cursor-pointer hover:border-b-5 hover:border-red-600 border-red-600" id='${cat.id}'>${cat.title}</li>`;
    });
};


const loadnews = (id) => {
    fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
        .then(res => res.json())
        .then((data) => {
            displayNews(data.articles);
        })
        .catch((err) => {
            showError();
        });
};

catagoryConatiner.addEventListener('click', (event) => {
    showLoading();
    const allLi = document.querySelectorAll('li');
    allLi.forEach((li) => {
        li.classList.remove('border-b-5');
    })
    if (event.target.localName === 'li') {
        event.target.classList.add('border-b-5')
    }
    loadnews(event.target.id);

})
const displayNews = (articles) => {
    newsContainer.innerHTML = "";
    if (articles.length === 0) {
        newsContainer.innerHTML =
            `<div class='bg-red-500 text-white text-xl col-span-3 p-6 '>No news found for this category</div>`;
    }
    else {
        articles.forEach(article => {
            newsContainer.innerHTML +=
                `<div class="border-2 border-gray-200 space-y-2 rounded-lg h-full flex flex-col justify-between">
                <div class="">
                    <img class="rounded-t-lg" src="${article.image.srcset[8].url}">
                </div>
                <div id="${article.id}" class="px-4 mb-2">
                    <div class="text-lg font-bold">${article.title}</div>
                    <div>${article.time}</div>
                </div>
                <div class="px-4 mb-4">
                    <button class="btn">Bookmark</button>
                    <button class="btn">View Details</button>
                </div>
       </div>`;
        })
    }
}

newsContainer.addEventListener('click', (event) => {
    if (event.target.innerText === 'Bookmark') {
        showBookmark(event.target);

    }
    if(event.target.innerText === 'View Details'){
        loadDetails(event.target);
    }
})

const showBookmark = (target) => {
    const title = target.parentNode.parentNode.childNodes[3].childNodes[1].innerText;
    const img = target.parentNode.parentNode.childNodes[1].childNodes[1].src;
    let existingbookmark = null;
    const bookmarks = bookmarkContainer.children;
    for (const bookmark of bookmarks) {
        const checkTitle = bookmark.querySelector('p').innerText;
        if (checkTitle === title) {
            existingbookmark = bookmark;
            return;
        }
    }
    // increase bookmark
    let value = parseInt(bookmarkCounter.innerText);
    bookmarkCounter.innerText = value + 1;

    bookmarkContainer.innerHTML += `<div class="border-2 border-gray-300 p-2 m-2 space-y-4">
    <img src='${img}'>
    <p class="text-md font-semibold">${title}</p>
    <button class="btn bg-red-600 w-full text-white">Delete</button>
    </div>`;

}
bookmarkContainer.addEventListener('click', (event) => {
    if (event.target.localName === 'button') {
        console.log(event.target.parentNode.remove());
        //decrease bookmark counter
        let value = parseInt(bookmarkCounter.innerText);
        bookmarkCounter.innerText = value - 1;
    }
})

const loadDetails = (target) =>{
    const id = target.parentNode.parentNode.childNodes[3].id;
    fetch(`https://news-api-fs.vercel.app/api/news/${id}`)
    .then(res => res.json())
    .then(data => displaydetails(data));
}

const displaydetails = (data) => {
 const img =  data.article.images.map(img => `<img class="rounded-lg p-2" src="${img.url}">`).join('');

       detailsContainer.innerHTML = `<h1 class="text-xl font-bold">${data.article.title}</h1>
       <div class="grid grid-cols-2">
        <div class="">${img}</div>
        <h1 class="">${data.article.content}</h1>
       </div>` ;
       my_modal.showModal();
}

const showError = () => {
    newsContainer.innerHTML =
        `<div class='bg-blue-500 text-white text-xl col-span-3 p-6 '>Something went wrong</div>`;
}

const showLoading = () => {
    newsContainer.innerHTML =
        `<div class='bg-green-500 text-white text-xl col-span-3 p-6 '>Loading.............</div>`;
}
loadcategory();
loadnews('main');