let logged=false;
let mods=JSON.parse(localStorage.getItem('mods')||'[]');

document.getElementById('loginBtn').onclick=()=>{
document.getElementById('loginModal').style.display='block';
};

function login(){
if(user.value==='Davin'&&pass.value==='jama'){
logged=true;
adminPanel.hidden=false;
loginModal.style.display='none';
}
}

addBtn.onclick=()=>{
let name=prompt('Mod Name');
let img=prompt('Bild URL');
let link=prompt('Download Link');
let yt=prompt('YouTube Link');
if(name){
mods.push({name,img,link,yt});
localStorage.setItem('mods',JSON.stringify(mods));
render();
}
}

function render(){
mods.innerHTML='';
let s=search.value?.toLowerCase()||'';
mods.filter(m=>m.name.toLowerCase().includes(s)).forEach((m,i)=>{
let d=document.createElement('div');
d.className='card';
d.innerHTML=`<img src="${m.img}"><h3>${m.name}</h3>
<a href="${m.link}" target="_blank">Download</a><br>
<a href="${m.yt}" target="_blank">YouTube</a>
${logged?'<br><button onclick="delMod('+i+')">Löschen</button>':''}`;
mods.appendChild(d);
});
}
function delMod(i){
mods.splice(i,1);
localStorage.setItem('mods',JSON.stringify(mods));
render();
}
search.oninput=render;
render();
