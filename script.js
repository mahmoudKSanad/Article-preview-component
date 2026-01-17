let shareBtn = document.getElementById("share-btn")
let shareList = document.getElementById("share-list")

shareBtn.addEventListener('click',function(){
    shareList.classList.toggle('hidden')
    shareBtn.classList.toggle('enable')
})

