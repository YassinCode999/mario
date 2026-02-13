let coins = 50
let btn = document.getElementById('update')
let save = document.getElementById('save')
let health = document.querySelector('.health')
let PlayerCoins = document.getElementById('PlayerCoins')
let text = document.getElementById('Text')
let img = document.querySelector('.img')
let load = document.getElementById('Load')




let HeartCount = img.children.length
  btn.onclick = function(){
    if (Number(PlayerCoins.textContent) >= coins){
        PlayerCoins.textContent = 
        Number(PlayerCoins.textContent - coins)
        let heart = document.createElement('img')
        heart.src =  "img/heart.png"
        img.appendChild(heart)
    }
}


/*saving*/
let span1 = document.createElement('span')
let span2 =  document.createElement('span')
span1.className = 'accept'
span2.className = 'refuse'


save.onclick = function(){
  text.innerHTML = ''
  text.textContent = 'are you sure'
  span1.textContent = 'yes'
  span2.textContent = 'no'
  text.append(span1, span2)
  span1.onclick = function(){
    
    localStorage.setItem(
      'PlayerUpdates',
      JSON.stringify({PlayerCoins: Number(PlayerCoins.textContent),
         HeartCount:img.children.length})
    )
    text.textContent = 'progress saved'
    

  }
 
  span2.onclick = function(){
    
    text.textContent = 'Coins and Hearts restored'
    localStorage.removeItem('PlayerUpdates')
    PlayerCoins.textContent = '100'
    let HeartCount = 3
    img.innerHTML = ''
    for(let i = 0 ; i < HeartCount; i++){
      let heart = document.createElement('img')
        heart.src =  "img/heart.png"
        img.appendChild(heart)
    }
  }
}

/*load*/
load.onclick = function(){
let saveData = localStorage.getItem('PlayerUpdates')
if (saveData){
  let data = JSON.parse(saveData)
  PlayerCoins.textContent = data.PlayerCoins
  img.innerHTML = ''
  text.textContent = "Load Game succeeded!"
  for(let i = 0 ; i < data.HeartCount ; i++){
       let heart = document.createElement('img')
        heart.src = "img/heart.png"
        img.appendChild(heart)
  }
}  else {
  text.textContent = "No saved data available."
}
}
