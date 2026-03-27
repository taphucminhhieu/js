let user = [
    {id: 1, name:"Lê Văn A", number:"0878767651", blood: 140, vote:"" },
    {id: 2, name:"Lê Văn B", number:"0878767651", blood: 80, vote:"" },
]

let namevalue = document.getElementById("nameUser")
let numberUser = document.getElementById("number")
let bloodUser = document.getElementById("blood")

let cardtbody = document.getElementById("tbody");

let render =() => {

    cardtbody.innerHTML = ""
    user= JSON.parse(localStorage.getItem("list")) || user
    
    user.forEach((el,index) => {
            if(el.blood >= 140){
            el.vote = "Huyết áp Cao"
        }else if(el.blood >= 90 && el.blood < 140){
            el.vote = "Huyết áp ổn định"
        }else{
            el.vote = "Huyết áp Thấp"
        }
        
        
        let creatTr = document.createElement("tr")
        creatTr.innerHTML = `
        <td>${index+1}</td>
        <td>${el.name}</td>
        <td>${el.number}</td>
        <td>${el.blood}</td>
        <td>${el.vote}</td>
        `
        
        cardtbody.appendChild(creatTr)
    });
}

render();


//thêm mới
let buttonAdd = document.getElementById("add")

buttonAdd.addEventListener("click",() => {

    let newUser = {
        id: Date.now(),
        name: namevalue.value ,
        number:  numberUser.value,
        blood: +bloodUser.value,
        vote:""
    }
    user.push(newUser)
    //rỗng
    namevalue.value=""
    numberUser.value=""
    bloodUser.value=""
    //lưu local
    localStorage.setItem("list",JSON.stringify(user));
    render();
})
    
    