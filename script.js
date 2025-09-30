const xhr= new XMLHttpRequest();
const sbmt=document.querySelector('#submit')
const git_url='https://api.github.com/users/'
const user_dashboard=document.querySelector('.users_dash')
let newUser;
const dflt=document.querySelector('.default')

const input = document.querySelector('#input');

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();  // prevent page reload
        document.querySelector('#submit').click();  // trigger button click
    }
});



sbmt.addEventListener('click', ()=>{
    const user=(input.value)
    if(user===''){
        alert("Please enter a valid username")
        return;
    }
    newUser=git_url+user;
    console.log(newUser);
    

    xhr.open('GET',newUser)
let pic,naame,followers,following,repo;
xhr.onreadystatechange = function(){
    if(xhr.readyState === 4){
        if(xhr.status===200){
            dflt.style.display='none'
        const data= JSON.parse(xhr.responseText)
        followers=data.followers;
        following=data.following;
        naame=data.name;
        pic=data.avatar_url;
        repo=data.public_repos;
         // ✅ update after data is received
                user_dashboard.innerHTML = `
                    <img src="${pic}" width="100" style="border-radius:50%"><br>
                    <strong>Name:</strong> ${naame} <br>
                    <strong>Followers:</strong> ${followers} <br>
                    <strong>Following:</strong> ${following} <br>
                    <strong>Public Repositories:</strong> ${repo}
                `;
            } else {
                user_dashboard.innerHTML = `<span style="color:red">User not found!</span>`;
            }
        }

    }
    xhr.send()
})


    
    





