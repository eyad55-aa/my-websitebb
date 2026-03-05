let btnAdd = document.querySelector(".btn");
let name_Math = document.querySelector('.name_Math');
let Mark = document.querySelector(".Mark");
let subjects_container = document.querySelector('.subjects-container');
let delete_all = document.querySelector('.delete-all');
let average_number = document.querySelector(".average-number");
let alerte=document.querySelector(".alerte");
let fa_times =document.querySelector(".fa-times");

let carte = JSON.parse(localStorage.getItem('cart'))||[];


window.onload = ()=>{
  check();
}

btnAdd.addEventListener("click", () => {
  if (name_Math.value == '' || Mark.value == '') {
    alerte.classList.add("active");
    setTimeout(() => {
      alerte.classList.remove('active');
    }, 3000);
  } else {
    let name = name_Math.value;
    let mark = parseFloat(Mark.value);
    name_Math.value = '';
    Mark.value = '';
    addMath(name,mark);
  }
});

fa_times.addEventListener("click",()=>{
  alerte.classList.remove("active")
})


delete_all.addEventListener('click',()=>{
  subjects_container.innerHTML = '';
  localStorage.clear();
  average_number.innerHTML = "";
   check()
})

  function addMath(name,mark){
    let carte = JSON.parse(localStorage.getItem('cart'))||[];
    let task = {
      nameMath : name,
      markMath : mark,
    }
    carte.push(task);
    localStorage.setItem('cart',JSON.stringify(carte));
    Generation();
  }



  function Generation(){
    let carte = JSON.parse(localStorage.getItem('cart'))||[];
    subjects_container.innerHTML = "";
    let sum =  0 ; 
    for(let i = 0 ; i < carte.length;i++){
        subjects_container.innerHTML+=`
      <div class="subject-box">
        <div class="subject-info">
          <span>${carte[i].nameMath}</span>
          <span>${carte[i].markMath}</span>
        </div>
        <button class="delete-btn" onclick="del(${i})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      `
      sum+=Number(carte[i].markMath)
    }

    let avarge = sum / carte.length;

    average_number.innerHTML  = avarge.toFixed(2);
  }


    function del(index){
      let carte = JSON.parse(localStorage.getItem('cart'))||[];
      carte.splice(index,1);
      localStorage.setItem('cart',JSON.stringify(carte));
      Generation();
      check();
    }

    function check(){
      if(subjects_container.innerHTML==''){
        average_number.innerHTML = '';
      }
    }

    Generation();
