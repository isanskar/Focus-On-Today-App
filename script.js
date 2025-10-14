const checkBoxList = document.querySelectorAll('.custom-checkbox')
const inputfields = document.querySelectorAll('.goal-input')
const errorLabel = document.querySelector('.error-label')
const progressLabel = document.querySelector('.progress-label')
const progressValue = document.querySelector('.progress-value')

const allQuotes = [
    'Raise the bar by completing your goals!',
    'Well begun is half done!',
    'Just a step away, keep going!',
    'Whoa! You just completed all the goals, time for chill :D',
]

const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {
    first : {
        name : '',
        completed : false,
    },
    second : {
        name : '',
        completed : false,
    },
    third : {
        name : '',
        completed : false,
    },
}

let completedGoalsCount = Object.values(allGoals).filter((goal)=>goal.completed).length

progressValue.style.width = `${(completedGoalsCount/3) * 100}%`

progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 compeleted`

progressLabel.innerText = allQuotes[completedGoalsCount]

checkBoxList.forEach( (checkbox)=>{

    checkbox.addEventListener("click",(e)=>{

        const allGoalsAdded = [...inputfields].every((input)=>{
            return input.value
        })

        if(allGoalsAdded){
            checkbox.parentElement.classList.toggle('completed')
            // progressValue.style.width = `${(completedGoalsCount/3) * 100}%`
            const inputId = checkbox.nextElementSibling.id
            allGoals[inputId].completed = !allGoals[inputId].completed
            completedGoalsCount = Object.values(allGoals).filter((goal)=>goal.completed).length
            progressValue.style.width = `${(completedGoalsCount/3) * 100}%`
            progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 compeleted`
            progressLabel.innerText = allQuotes[completedGoalsCount]
            localStorage.setItem('allGoals',JSON.stringify(allGoals));
        }
        else{
            errorLabel.parentElement.classList.add('show-error')
        }
    })
})

inputfields.forEach((input)=>{

    if(allGoals[input.id].completed){
        input.parentNode.classList.add('completed')
    }

    input.value = allGoals[input.id].name

    input.addEventListener("focus",(e)=>{
        errorLabel.parentElement.classList.remove('show-error')
    })

    input.addEventListener('input', (e)=>{

        if(allGoals[input.id].completed){
            input.value = allGoals[input.id].name
            return
        }

        allGoals[input.id] = {   
            name : e.target.value,
            completed : false,    
        };

        localStorage.setItem('allGoals',JSON.stringify(allGoals)); 

    })
})

