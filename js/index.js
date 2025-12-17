var userName = document.getElementById("userName");
var userNum = document.getElementById("userNumber");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userGroup = document.getElementById("userGroup");
var userNotes = document.getElementById("userNotes");
var userImg = document.getElementById("userImage");
var search = document.getElementById("search");
var addbtn = document.getElementById("add");
var updatebtn = document.getElementById("update");
var myModal = document.getElementById("myModal");
var favstar = document.getElementById("favstar");
var emstar = document.getElementById("emstar");
var parem = document.getElementById("parem");
var parfv = document.getElementById("parfv");
var logoEmergency =document.getElementById("logoEmergency");
var usersContainer = [];


document.getElementById("parfv").classList.remove("d-none")
display()

if(localStorage.getItem('users')!==null){
    usersContainer=JSON.parse(localStorage.getItem('users'))
}
display()
renderFavorites();
renderEmergency();



function adduser(){
  
  
  if(validateForm(userName)&&validateForm(userNum)&&validateForm(userEmail)){
    var user={
      name : userName.value,
      num : userNum.value,
      email : userEmail.value,
      address : userAddress.value,
      group : userGroup.value,
      notes : userNotes.value,
      img : userImg.value,
      fav : false,
      emergency : false
    }
    usersContainer.push(user);
    display()
    clearForm();
    updateCounters();
    document.getElementById("myModal").add(d-none);

    localStorage.setItem("users",JSON.stringify(usersContainer))
  
    console.log(usersContainer)
    Swal.fire({
      title: "Added",
      text: "Content are added successfuly.",
      icon: "success",
      draggable: true
    });
  }
  else if(validateForm(userName)==false){
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });

  }
  else if(validateForm(userNum)==false){
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone for the contact!",
    });

  }
  else if(validateForm(userEmail)==false){
    Swal.fire({
      icon: "error",
      title: "Missing Email",
      text: "Please enter a email for the contact!",
    });

  }

 
}

function clearForm(){
  userName.value=null;
  userNum.value=null;
  userEmail.value=null;
  userAddress.value=null;
  userGroup.value=null;
  userNotes.value=null;
  userImg.value=null;


  userName.classList.remove("is-valid")    
  userNum.classList.remove("is-valid")    
  userEmail.classList.remove("is-valid")    
 

}

function display(){
  
  var cartonna="";
  for(var i=0 ; i<usersContainer.length ; i++){
    cartonna+=cratCols(i)
  }
  document.getElementById("card").innerHTML=cartonna

  if (userGroup.value === "Family") {
    document.getElementById(`Family-${i}`).classList.remove("d-none");
} 
else if (userGroup.value === "Friends") {
  document.getElementById(`Friends-${i}`).classList.remove("d-none");
}
else if (userGroup.value === "Work") {
    document.getElementById(`Work-${i}`).classList.remove("d-none");
}
else if (userGroup.value === "School") {
    document.getElementById(`School-${i}`).classList.remove("d-none");
}
else if (userGroup.value === "Other") {
    document.getElementById(`Other-${i}`).classList.remove("d-none");
}


console.log(userGroup.value)
clearForm()

}


function cratCols(i){
  return `<div class="col-md-6 col-12 p-3">
  <div class="inner userr card bg-white border">
    <div class="user p-3">
      <div class="head d-flex">
        <div class="photo innerspan4 position-relative d-flex align-items-center justify-content-center text-white fw-bold">
          <span class="">S</span>
          <span id="favstar-${i}" class="d-flex d-none lign-items-center justify-content-center rounded-circle  bg-warning star-top"><i class="fa-solid fa-star  text-white"></i></span>
          <span id="emstar-${i}" class="d-flex d-none lign-items-center justify-content-center rounded-circle   star-bottom"><i class="fa-solid fa-heart-pulse  text-white"></i></span>

        </div>
        <div class="desc ms-3">
        <h3 class="mb-0 h6 fw-bold">${usersContainer[i].name}</h3>
        <div class="d-flex my-2">
          <span class="phone d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-2xs"></i></span>
          <p class="lead title3">${usersContainer[i].num}</p>
        </div>
      </div>

      </div>
      <div class="d-flex my-2">
        <span class="email d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-envelope fa-2xs"></i></span>
        <p class="lead title2">${usersContainer[i].email}</p>
      </div>

      <div class="d-flex my-2">
        <span class="location d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-location-dot fa-2xs"></i></span>
        <p class="lead title2">${usersContainer[i].address}</p>
      </div>
      <div class="d-flex">
        <span id="Family-${i}" class="phone1 d-inline-flex p-1 align-items-center justify-content-center me-2 d-none">Family</span>
        <span id="School-${i}" class="school d-inline-flex p-1 align-items-center justify-content-center me-2 d-none">school</span>
        <span id="Other-${i}" class="other d-inline-flex p-1 align-items-center justify-content-center me-2 d-none">other</span>
        <span id="Friends-${i}" class="friends d-inline-flex p-1 align-items-center justify-content-center me-2 d-none">friends</span>
        <span id="Work-${i}" class="work d-inline-flex p-1 align-items-center justify-content-center me-2 d-none">work</span>
        <span id="logoEmergency-${i}" class="Emergency d-inline-flex p-1 align-items-center justify-content-center me-2 d-none"><i class="fa-solid fa-heart-pulse fa-sm me-1"></i> Emergency</span>
      </div>

      


      </div>
      <div class="card-footer mt-3 bg-secondary-subtle d-flex">
        <div class="one d-flex">
          <a href="tel:01153604113" class="text-decoration-none"><span class="phonee d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-sm"></i></span>
          </a>
          <a href="mailto:amasser98@gmail.com" class="text-decoration-none"><span class="emaile d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-envelope fa-sm"></i></span>
          </a>
        </div>

        <div class="one d-flex ms-auto">
          <button class="foot">
            <span onclick="displayfav(${[i]})" class="star d-flex align-items-center justify-content-center me-2"><i class="fa-regular fa-star fa-sm"></i></span>
          </button>
          <button class="foot">
            <span onclick="displayEmergency(${[i]})" class="heart d-flex align-items-center justify-content-center me-2"><i class="fa-regular fa-heart fa-sm"></i></span>
          </button>
          <button class="foot">
            <span onclick="setFormForUpdate(${[i]})" data-bs-toggle="modal" data-bs-target="#myModal" class="pen d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-pen fa-sm"></i></span>
          </button>
          <button class="foot">
            <span onclick="deleteUser(${i})"  class="pasket d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-trash fa-sm"></i></span>
          </button>
        </div>

      </div>


    </div>
  </div>`
}


function renderFavorites(){
  var favCart = "";

  for(var i = 0; i < usersContainer.length; i++){
    if(usersContainer[i].fav === true){
      favCart += `
      <div class="head1 p-2 d-flex align-items-center rounded-3 my-2">
  <div class="sta d-flex align-items-center justify-content-center">
    <span class="innerspanfd d-flex align-items-center justify-content-center text-white fw-bold">S</span>
  <div class="desc ms-3">
    <h3 class="mb-0 h6 ">${usersContainer[i].name}</h3>
    <div class="d-flex my-2">
      <p class="lead title3 mb-0">${usersContainer[i].num}</p>
    </div>            
  </div>
  </div>
  
  <a href="tel:01153604113" class="text-decoration-none ms-auto"><span class="phonee d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-sm"></i></span>
  </a>

</div>`;
    }
    // parfv.classList.add("d-none")
  document.getElementById(`favstar-${i}`).classList.remove("d-none");
  }
  
  document.getElementById("fav").innerHTML = favCart;
}


function renderEmergency(){
  var emCart = "";

  for(var i = 0; i < usersContainer.length; i++){
    if(usersContainer[i].emergency === true){
      emCart += `
      <div class="head2 p-2 d-flex align-items-center rounded-3 my-2">
  <div class="sta d-flex align-items-center justify-content-center">
    <span class="innerspanfd d-flex align-items-center justify-content-center text-white fw-bold">S</span>
  <div class="desc ms-3">
    <h3 class="mb-0 h6 ">${usersContainer[i].name}</h3>
    <div class="d-flex my-2">
      <p class="lead title3 mb-0">${usersContainer[i].num}</p>
    </div>            
  </div>
  </div>
    
  <a href="tel:01153604113" class="text-decoration-none ms-auto"><span class="emailee d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-sm"></i></span>
  </a>
  
</div>`;
    }
    // parem.classList.add("d-none")
    document.getElementById(`logoEmergency-${i}`).classList.remove("d-none");
    document.getElementById(`emstar-${i}`).classList.remove("d-none");
  }
  
  document.getElementById("emergency").innerHTML = emCart;
}

function displayfav(i){
  usersContainer[i].fav = true;
  // parfv.classList.add("d-none")

  localStorage.setItem("users", JSON.stringify(usersContainer));
  renderFavorites();
  updateCounters();
}

function displayEmergency(i){
  usersContainer[i].emergency = true;
  localStorage.setItem("users", JSON.stringify(usersContainer));
  renderEmergency();
  updateCounters();
}

function updateCounters(){
  var all = usersContainer.length;
  var fav = 0;
  var emergency = 0;

  for(var i = 0; i < usersContainer.length; i++){
    if(usersContainer[i].fav === true){
      fav++;
    }
    if(usersContainer[i].emergency === true){
      emergency++;
    }
  }

  document.getElementById("countall").innerText = all;
  document.getElementById("countfav").innerText = fav;
  document.getElementById("countem").innerText = emergency;
  localStorage.setItem('users',JSON.stringify(usersContainer))

}















// function displayfav(i){
//   usersContainer[i].fav = true;
//   var user =usersContainer[i];
//   var cartonna=""
//   cartonna=`<div class="head1 p-2 d-flex align-items-center rounded-3 my-2">
//   <div class="sta d-flex align-items-center justify-content-center">
//     <span class="innerspanfd d-flex align-items-center justify-content-center text-white fw-bold">S</span>
//   <div class="desc ms-3">
//     <h3 class="mb-0 h6 ">${user.name}</h3>
//     <div class="d-flex my-2">
//       <p class="lead title3 mb-0">${user.num}</p>
//     </div>            
//   </div>
//   </div>
  
//   <a href="tel:01153604113" class="text-decoration-none ms-auto"><span class="phonee d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-sm"></i></span>
//   </a>

// </div>`
  

//   parfv.classList.add("d-none")
//   document.getElementById(`favstar-${i}`).classList.remove("d-none");
//   localStorage.setItem('users',JSON.stringify(usersContainer))

//   document.getElementById("fav").innerHTML=cartonna

// }


// function displayEmergency(i){
//   usersContainer[i].emergency = true;

//   var user = usersContainer[i];
//   var cartonna=""
//   cartonna=`<div class="head2 p-2 d-flex align-items-center rounded-3 my-2">
//     <div class="sta d-flex align-items-center justify-content-center">
//       <span class="innerspanfd d-flex align-items-center justify-content-center text-white fw-bold">S</span>
//     <div class="desc ms-3">
//       <h3 class="mb-0 h6 ">${user.name}</h3>
//       <div class="d-flex my-2">
//         <p class="lead title3 mb-0">${user.num}</p>
//       </div>            
//     </div>
//     </div>
    
//     <a href="tel:01153604113" class="text-decoration-none ms-auto"><span class="emailee d-flex align-items-center justify-content-center me-2"><i class="fa-solid fa-phone fa-sm"></i></span>
//     </a>
  
//   </div>`
//   parem.classList.add("d-none")
//   document.getElementById("logoEmergency").classList.remove("d-none");
//   document.getElementById(`emstar-${i}`).classList.remove("d-none");
//   localStorage.setItem("users",JSON.stringify(usersContainer))

//   document.getElementById("emergency").innerHTML=cartonna

// }


function deleteUser(deletedIndex){
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
  });
  swalWithBootstrapButtons.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      swalWithBootstrapButtons.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });
    } else if (
      /* Read more about handling dismissals below */
      result.dismiss === Swal.DismissReason.cancel
    ) {
      swalWithBootstrapButtons.fire({
        title: "Cancelled",
        text: "Your imaginary file is safe :)",
        icon: "error"
      });
    }
  });
  usersContainer.splice(deletedIndex,1);
  display()
  updateCounters()
  localStorage.setItem('users',JSON.stringify(usersContainer))
}

var updateIndex;
function setFormForUpdate(i){
  updateIndex=i;
  userName.value=usersContainer[i].name;
  userNum.value=usersContainer[i].num;
  userEmail.value=usersContainer[i].email;
  userAddress.value=usersContainer[i].address;
  userGroup.value=usersContainer[i].group;
  userNotes.value=usersContainer[i].notes;
  userImg.value=usersContainer[i].img;
  document.getElementById("myModal").remove(d-none);

  addbtn.classList.add("d-none")
  updatebtn.classList.remove("d-none")
}

function updateProduct(){
  Swal.fire({
    title: "Updated",
    text: "Content are updated successfuly.",
    icon: "success",
    draggable: true
  });
  usersContainer[updateIndex].name=userName.value;
  usersContainer[updateIndex].num=userNum.value;
  usersContainer[updateIndex].email=userEmail.value;
  usersContainer[updateIndex].address=userAddress.value;
  usersContainer[updateIndex].group=userGroup.value;
  usersContainer[updateIndex].notes=userNotes.value;
  usersContainer[updateIndex].img=userImg.value;
  display()
  
  localStorage.setItem("users",JSON.stringify(usersContainer))
  clearForm();
  updateCounters()
  addbtn.classList.remove("d-none")
  document.getElementById("myModal").add(d-none);
  updatebtn.classList.add("d-none")
}

function searchUser(){
  var cartonna ="";
  var term = search.value;
  for (var i=0 ; i<usersContainer.length ; i++){
    if(usersContainer[i].name.toLowerCase().includes(term.toLowerCase())){
      cartonna+=cratCols(i)
    }
     if(usersContainer[i].num.toLowerCase().includes(term.toLowerCase())){
      cartonna+=cratCols(i)
    }
     if(usersContainer[i].email.toLowerCase().includes(term.toLowerCase())){
      cartonna+=cratCols(i)
    }
  }
  document.getElementById("card").innerHTML=cartonna
}


function validateForm(ele){
  var regrx={
      userName :/^[a-zA-Z0-9]{3,8}$/,
      userNumber :/^01[0125][0-9]{8}$/,
      userEmail :/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/,

  }
  if (regrx[ele.id].test(ele.value)){
      ele.classList.remove('is-invalid')
      ele.classList.add('is-valid')
      ele.nextElementSibling.classList.add("d-none")

      return true;
  }
  else{
      ele.classList.add('is-invalid')
      ele.classList.remove('is-valid')
      ele.nextElementSibling.classList.remove("d-none")
      return false;
  }

}
