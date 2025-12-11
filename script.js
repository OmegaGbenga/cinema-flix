let movieWrapper=document.querySelector(".movie-wrapper")
let movieContainer=document.querySelector(".movie-container")
let submitBtn=document.querySelector(".submit")
let InputField=document.querySelector(".search")
let faveBtn=document.querySelector(".faveBtn")
let faveContainer = document.querySelector(".favorite-container")
let homebtn = document.querySelector(".favorite-container button")




document.addEventListener("DOMContentLoaded", async ()=>{
    const response = await fetch("https://api.themoviedb.org/3/discover/movie?api_key=e652a0dc347c766ad2b04d3d0bffd5dd")

    try {
        if(!response.ok){
            throw new Error("could not fetch resource❗❗❗❗")
        }
    } catch (error) {
        console.error(error)
    }

    let data= await response.json();

     movieWrapper.innerHTML="";

    // console.log(data)

    let movies= data.results

    movies.forEach(movie => {

        let rating= movie.vote_average

        let roundup=Number(rating.toFixed(1))
        movieWrapper.innerHTML += `
             <div class="movie-container">
                <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="Movie-poster" srcset="">
                <div class="movie-info">
                    <h5 class="movie-title">${movie.title}</h5>
                    <p class="year">${movie.release_date}</p>
                    <p class="rating">${roundup}</p>
                    <button class="like">&#10083;</button>
                </div>
            </div>
        `

    });
    //  let movieContainer=document.querySelectorAll(".movie-container")
        let likebtn=movieWrapper.querySelectorAll(".like")
        
        likebtn.forEach(like => {
            like.addEventListener("click", ()=>{
                 like.classList.toggle("active");
                let faveContainer = document.querySelector(".favorite-container")
                 if(like.classList.contains("active")){
                 let movie=   like.closest(".movie-container")
                    let clone= movie.cloneNode(true)
                    faveContainer.append(clone)
                 }
                  
                 let clonedmovie= faveContainer.querySelectorAll(".movie-container")
                //    let liked=clonedmovie.querySelector(".like.active")
                 
                 clonedmovie.forEach(liked=> {
                     liked.addEventListener("click", ()=>{
                        liked.classList.remove("active");

                        if(!liked.classList.contains("active")){
                            // let favemovie= liked.closest(".movie-container")
                            liked.remove()
                        }
                    })
                 });
            })
    
        });

     InputField.value="";
})




submitBtn.addEventListener("click", async (e)=>{
    e.preventDefault();

    movieWrapper.innerHTML="";

    let query = InputField.value;
    const search = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=e652a0dc347c766ad2b04d3d0bffd5dd&query=${query}`);


    try {
        if(!search.ok){
            throw new Error("Could not fetch result")
        }
    } catch (error) {
        console.error(error)
    }

    let found= await search.json()
    // console.log(found)

    let tabs= found.results;

    tabs.forEach(tab => {
        movieWrapper.innerHTML +=`<div class="movie-container">
                <img src="https://image.tmdb.org/t/p/w200${tab.poster_path}" alt="Movie-poster" srcset="">
                <div class="movie-info">
                    <h5 class="movie-title">${tab.title}</h5>
                    <p class="year">${tab.release_date}</p>
                    <p class="rating">${tab.vote_average}</p>
                    <button class="like">&#10083;</button>
                </div>
             </div>`


            });
            //  let searchcard= movieWrapper.querySelectorAll(".movie-container")
             let buttonlike= movieWrapper.querySelectorAll(".like")


             buttonlike.forEach(button => {
                button.addEventListener("click", ()=>{

                    button.classList.toggle("active")
   
                    if(button.classList.contains("active")){
                        let moviecard= button.closest(".movie-container")
   
                        let clone=moviecard.cloneNode(true)
                        faveContainer.append(clone)
   
                    }

                    let clonedSearch=faveContainer.querySelectorAll(".movie-container");
                    
                    clonedSearch.forEach(cloned=>{
                    button=cloned.querySelector(".like")
                    button.addEventListener("click", ()=>{
                        button.classList.remove("active")

                        if(!button.classList.contains("active")){
                            cloned.remove()
                        }
                        
                    })
                   })
                })


            
    });



    InputField.value="";
})



faveBtn.addEventListener("click", async(e)=>{
    e.preventDefault();

    movieWrapper.style.display="none";
    faveContainer.style.display="grid"
    faveContainer.style.gridTemplateColumns="repeat(4,1fr)";
    faveContainer.style.margin ="40px"

})



homebtn.addEventListener("click", ()=>{
    movieWrapper.style.display="grid";
    faveContainer.style.display="none"
} )