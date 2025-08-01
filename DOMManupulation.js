let inp = document.querySelector("#text")
let p = document.querySelector("p")

inp.addEventListener("input", function(){
    console.log(inp.value);
    p.innerText = inp.value;
})


 //event bubbling
   let btn = document.querySelector("button");
  //  let inp = document.querySelector("input");
   let ul = document.querySelector("ul")


   btn.addEventListener("click", function(){
    let item = document.createElement("li"); //make list
    item.innerText = inp.value; // add inner text of item 



    let delbtn = document.createElement("button")
    delbtn.innerText = "delete"
    delbtn.classList.add("delete");


    item.appendChild(delbtn)
    ul.appendChild(item)

    console.log(inp.value)
    inp.value = "";

   });

  //  let delbtns = document.querySelectorAll(".delete");
  //  for(delbtn of delbtns){
  //   delbtn.addEventListener("click", function(){
  //     let par = this.parentElement;
  //     console.log(par);
  //     par.remove();
  //   })
  //  }

  ul.addEventListener("click", function(event){
if(event.target.nodeName == "BUTTON"){
  let listitem = event.target.parentElement;
  listitem.remove();
  console.log("deleted")

}


  })