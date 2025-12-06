let person = [
    {id:1,name:"Edris"},
    {id:2,name:"Mey"},
    {id:3,name:"Pich"},
    {id:4,name:"Tra"},
    {id:5,name:"Yaa"},
    {id:6,name:"Din"},
    {id:7,name:"Ti"},
    {id:8,name:"Ta"},
    {id:9,name:"Toro"},
]

const lists=document.getElementById("list")
//count
const count =document.getElementById("count")
const search= document.getElementById("search")

let message=""
if(person.length<1){
    message="Not Has User : "
    count.style.color="red"
    count.style.display="block"
    count.style.textAlign="center"
    count.style.fontSize="25px"
}else if(person.length ==1){
    message="Count : "
}else{
    message="Counts :"
}
count.textContent = message + person.length;

person.forEach((p,i)=>{
    lists.innerHTML += 
    `
    <li>
         <span>${i+1}.${p["name"]}</span>
         <span class="btn btn-remove" data-id="${p[`id`]}">
         <i class="fa-solid fa-trash"></i>
         </span>
     </li>
    `
    
})
// Count



const btnremove=document.querySelectorAll(".btn-remove")

btnremove.forEach((btn,i) =>{
    btn.addEventListener('click',function(){
        // person.splice(i,1)
Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    //Add Code
       let id =Number(btn.dataset.id)
       const newperson =person.filter((e)=>e.id !=id)
       person=newperson;
       btn.parentElement.remove();

       count.textContent= message + person.length;
Swal.fire({
  title: "Success!",
  text: "Congratulation You Losing  The User...",
  imageUrl: "https://i.pinimg.com/1200x/ef/67/c6/ef67c691665bae03acfee9012cc88250.jpg",
  imageWidth: 500,
  imageHeight: 300,
  imageAlt: "Custom image"
});
    // Swal.fire({
    //   title: "Deleted!",
    //   text: "Your file has been deleted.",
    //   icon: "success"
    // });
  }
});

    // if(window.confirm("Are You Sure Want To Delete")){

    //     let id =Number(btn.dataset.id)
    //     const newperson =person.filter((e)=>e.id !=id)
    //     person=newperson;
    //     btn.parentElement.remove();

    // }
        // let id =Number(btn.dataset.id)
        // const newperson =person.filter((e)=>e.id !=id)
        // person=newperson;

        let message=""
        if(person.length>1){
            message="Counts :"
        }else if(person.length==1){
            message="Count :"
        }else{
            message="Not Has User :"
            count.style.color="red"
            count.style.display="block"
            count.style.textAlign="center"
            count.style.fontSize="25px"
        }

        count.textContent= message + person.length;
        // btn.parentElement.remove();
        
    })
})
search.addEventListener("input", function(){
    
    lists.innerHTML="";
    const searchValue =search.value.toLowerCase();
    let searchPerson=person.filter(e=>
        e.name.toLowerCase().includes(searchValue.toLowerCase()))
    
        searchPerson.forEach((p,i)=>{
        lists.innerHTML +=`
     <li>
         <span>${i+1}.${p["name"]}</span>
         <span class="btn btn-remove" data-id="${p[`id`]}">
         <i class="fa-solid fa-trash"></i>
         </span>
     </li>
        `
    })

      if(searchPerson.length < 1){
            lists.innerHTML="<h1 style='color :red;'>Not Found...</h1>"
        }
count.textContent = message + searchPerson.length;
})
