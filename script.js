
const choices = document.querySelectorAll('.choice')
const userChoice = document.getElementById('userchoice')
const compChoice = document.getElementById('compChoice')
const finalResult = document.getElementById('finalResult')



choices.forEach(choice=>{
    choice.addEventListener('click',()=>{
        const user =choice.dataset.choice
        const comp =getcompChoice()
        const result =getResult(user , comp)
        userChoice.textContent = 'You : ' + user
        compChoice.textContent = 'Computer : ' + comp
        finalResult.textContent = 'Result : ' + result


    })
})

function getcompChoice(){
    const arr = ['Stone' , 'Paper' , 'Scissors']
    const index = Math.floor(Math.random()*3)

    return arr[index]

}

function getResult(user , comp){
      
    if(user===comp)return 'Draw'
    if(user ==='Stone' && comp === 'Scissors' || user === 'Paper' && comp === 'Stone' || user === 'scissors' && comp === 'Paper'){
        return "You Win 🎊"

    }else{
        return "You Lost 😒"

    }
    

}
