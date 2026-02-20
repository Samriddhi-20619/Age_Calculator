function handleInput(){
    const date = document.getElementById("date").value;
    const result = document.getElementById("result")
     if(date==""){
        alert("Enter your birth date");
        return;
    }
    const currentDate = new Date();
    const givenDate = new Date(date)
    let age = currentDate.getFullYear() - givenDate.getFullYear();
    const currentMonth = currentDate.getMonth()
    const givenMonth = givenDate.getMonth()
    const currentDay = currentDate.getDate()
    const givenDay = givenDate.getDate()
    if( currentMonth < givenMonth || (currentMonth==givenMonth && currentDay < givenDay)){
       age--;
    }
    result.textContent = `Your age is ${age} years old.`;
}