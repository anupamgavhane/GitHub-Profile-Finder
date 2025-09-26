// function orderFood(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if(Math.random()<0.5)
//                 res();
//             else
//                 rej();
//         },2000);
//     })
// }

// orderFood()
// .then(()=>{
//     console.log("Pizza delivered");
// })
// .catch(()=>{
//     console.log("Delivery Failed!");
// })

// 

// -----------------------------------------------------------------------------------------------------------
// document.querySelector('#form1').addEventListener('submit',function(e){
//     e.preventDefault();
//     const username=e.target.username.value;
//     let url="https://api.github.com/users/"+username;
//     fetch(url)
// .then(res=>res.json())
// .then((data)=>{
//     console.log(data);
//     fetchrepo(url);
// })
// });

// function fetchrepo(url1){
//     let url2= `${url1}/repos`;
//     fetch(url2)
//     .then(raw=>raw.json())
//     .then((data)=>{
//         console.log(data);
//     })
// }


// --------------------------------------------------------------------------------------------------------------
function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`)
    .then(raw=>{
        if(!raw.ok) throw new Error('User not found.');
        return raw.json();
    });
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
    .then(raw=>{
        if(!raw.ok) throw new Error("Repos not found!");
        return raw.json();
    })
}
    



let pcard=document.querySelector('#profCard')
let usernameinp=document.querySelector('.usernameinp')
let searchbtn=document.querySelector('.search')
searchbtn.addEventListener('click',function(){
    let username=usernameinp.value.trim();
    if(username.length>0){
        getProfileData(username)
        .then(data=>{
            decorateBox(data);
        })
    }
    else{
        alert("User not found!")
    }
})



function decorateBox(data){
    let code=` <div class="w-full max-w-md bg-gray-900 text-white rounded-2xl shadow-2xl p-6">
    
    <div class="flex flex-col items-center text-center">
      <img class="w-20 h-20 rounded-full border-4 border-pink-500 shadow-lg" src="${data.avatar_url}" alt="Avatar">
      <h2 class="mt-3 text-xl font-bold">${data.name}</h2>
      <p class="text-gray-400 text-sm">@${data.login}</p>
      <p class="text-gray-300 mt-2 text-sm">${data.bio?data.bio:"No bio."}</p>
    </div>

    
    <div class="grid grid-cols-3 gap-3 mt-5 text-center">
      <div class="p-3 rounded-lg bg-gray-800 shadow">
        <h3 class="text-sm font-semibold">Repos</h3>
        <p class="text-lg font-bold text-pink-400">${data.public_repos}</p>
      </div>
      <div class="p-3 rounded-lg bg-gray-800 shadow">
        <h3 class="text-sm font-semibold">Followers</h3>
        <p class="text-lg font-bold text-blue-400">${data.followers}</p>
      </div>
      <div class="p-3 rounded-lg bg-gray-800 shadow">
        <h3 class="text-sm font-semibold">Following</h3>
        <p class="text-lg font-bold text-green-400">${data.following}</p>
      </div>
    </div>

    
    <div class="mt-5 text-center">
      <a href="https://github.com/${data.login}" target="_blank" 
         class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 font-semibold shadow hover:opacity-90 transition text-sm">
        Visit Profile
      </a>
    </div>
  </div>`
  pcard.innerHTML=code;
}




