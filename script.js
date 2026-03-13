const apiKey = "YOUR_API_KEY"
const newsContainer = document.getElementById("news-container")
const topicSelect = document.getElementById("topic")
const loadBtn = document.getElementById("loadNews")

async function fetchNews(topic){

newsContainer.innerHTML = "Loading..."

try{

const response = await fetch(
`https://newsapi.org/v2/top-headlines?country=us&category=${topic}&apiKey=${apiKey}`
)

const data = await response.json()

displayNews(data.articles)

}
catch(error){
newsContainer.innerHTML = "Error loading news"
}

}

function displayNews(articles){

newsContainer.innerHTML = ""

articles.slice(0,6).forEach(article => {

const card = document.createElement("div")
card.className = "card"

card.innerHTML = `
<img src="${article.urlToImage || ''}">
<h3>${article.title}</h3>
<p>${article.description || ""}</p>
<a href="${article.url}" target="_blank">Read More</a>
`

newsContainer.appendChild(card)

})

}

loadBtn.addEventListener("click", () => {
fetchNews(topicSelect.value)
})

window.addEventListener("load", () => {
fetchNews("technology")
})
