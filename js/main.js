var photoinput = document.getElementById("photoInput")
var nameinput = document.getElementById("fullName")
var phonenumberinput = document.getElementById("phoneNumber")
var emailinput = document.getElementById("emailAddress")
var addressinput = document.getElementById("address")
var groupinput = document.getElementById("group")
var notesinput = document.getElementById("notes")
var favoriteinput = document.getElementById("isFavorite")
var emergencyinput = document.getElementById("isEmergency")
var searchinput=document.getElementById("searchInput")
var contactlist=[]
if(localStorage.getItem("contacts")!==null){

    contactlist=JSON.parse(localStorage.getItem("contacts"))
    
    displaycontacts()
}

function addcontact(){
    var contact = {
        photo: `images/${photoinput.files[0]?.name}`,
        fullname: nameinput.value,
        phonenumber: phonenumberinput.value,
        email: emailinput.value,
        address: addressinput.value,
        group: groupinput.value,
        notes: notesinput.value,
        favorite: favoriteinput.checked,
        emergency: emergencyinput.checked

    }
contactlist.push(contact)
localStorage.setItem("contacts",JSON.stringify(contactlist))
clearinputs()
displaycontacts()
}

function clearinputs(){
      photoinput.value=""
        nameinput.value=""
         phonenumberinput.value=""
        emailinput.value=""
         addressinput.value=""
        groupinput.value=""
         notesinput.value=""
       favoriteinput.checked=false
 emergencyinput.checked=false
}

function displaycontacts(){

var container=""

for(var i=0;i<contactlist.length;i++){
    if(photoinput.files[0]){

        container+=`
                       <div class="col-md-6">
     
                   <div class="contact-card">
                     <div class="contact-header">
                       <div
                         class="contact-avatar bg-primary favorite emergency"
                        
                       >
                      <img src="${contactlist[i].photo}" alt="${contactlist[i].fullname}">
                       
     
                       </div>
                       <div class="contact-info">
                         <h4>${contactlist[i].fullname}</h4>
                       </div>
                     </div>
                     <div class="contact-details">
                       <div class="contact-detail phone">
                         <i class="fas fa-phone"></i>
                         <span>${contactlist[i].phonenumber}</span>
                       </div>
                       <div class="contact-detail email">
                         <i class="fas fa-envelope"></i>
                         <span>${contactlist[i].email}</span>
                       </div>
                       <div class="contact-detail address">
                         <i class="fas fa-map-marker-alt"></i>
                         <span>${contactlist[i].address}</span>
                       </div>
                     </div>
                     <div class="contact-tags">
                       <span class="tag family">${contactlist[i].group}</span>
                       <span class="tag emergency">
                         <i class="fas fa-heartbeat"></i> Emergency
                       </span>
                       <span class="tag favorite">
                         <i class="fas fa-star"></i> Favorite
                       </span>
                     </div>
                     <div class="contact-actions">
                       <button class="contact-action call" title="Call">
                         <i class="fas fa-phone"></i>
                       </button>
                       <button class="contact-action email" title="Email">
                         <i class="fas fa-envelope"></i>
                       </button>
                       <button
                         class="contact-action favorite active"
                         title="Favorite"
                       >
                         <i class="fas fa-star"></i>
                       </button>
                       <button
                         class="contact-action emergency active"
                         title="Emergency"
                       >
                         <i class="fas fa-heart"></i>
                       </button>
                       <button class="contact-action" title="Edit">
                         <i class="fas fa-edit"></i>
                       </button>
                       <button  onclick="deletebtnpress(${i})" class="contact-action delete" title="Delete">
                         <i class="fas fa-trash"></i>
                       </button>
                     </div>
                   </div>
     
                       </div>` 
                    }
                    else{
                        container+=`
                                       <div class="col-md-6">
                     
                                   <div class="contact-card">
                                   <div class="contact-header">
                                   <div
                                   class="contact-avatar bg-primary favorite emergency"
                                   
                                   >
                                   
                                   ${contactlist[i].fullname.charAt(0).toUpperCase()}${contactlist[i].fullname.charAt((contactlist[i].fullname.indexOf(" "))+1).toUpperCase()}
                                     
                     
                                       </div>
                                       <div class="contact-info">
                                         <h4>${contactlist[i].fullname}</h4>
                                       </div>
                                     </div>
                                     <div class="contact-details">
                                       <div class="contact-detail phone">
                                         <i class="fas fa-phone"></i>
                                         <span>${contactlist[i].phonenumber}</span>
                                       </div>
                                       <div class="contact-detail email">
                                         <i class="fas fa-envelope"></i>
                                         <span>${contactlist[i].email}</span>
                                       </div>
                                       <div class="contact-detail address">
                                         <i class="fas fa-map-marker-alt"></i>
                                         <span>${contactlist[i].address}</span>
                                       </div>
                                     </div>
                                     <div class="contact-tags">
                                       <span class="tag family">${contactlist[i].group}</span>
                                       <span class="tag emergency">
                                         <i class="fas fa-heartbeat"></i> Emergency
                                       </span>
                                       <span class="tag favorite">
                                         <i class="fas fa-star"></i> Favorite
                                       </span>
                                     </div>
                                     <div class="contact-actions">
                                       <button class="contact-action call" title="Call">
                                         <i class="fas fa-phone"></i>
                                       </button>
                                       <button class="contact-action email" title="Email">
                                         <i class="fas fa-envelope"></i>
                                       </button>
                                       <button
                                         class="contact-action favorite active"
                                         title="Favorite"
                                       >
                                         <i class="fas fa-star"></i>
                                       </button>
                                       <button
                                         class="contact-action emergency active"
                                         title="Emergency"
                                       >
                                         <i class="fas fa-heart"></i>
                                       </button>
                                       <button class="contact-action" title="Edit">
                                         <i class="fas fa-edit"></i>
                                       </button>
                                       <button  onclick="deletebtnpress(${i})" class="contact-action delete" title="Delete">
                                         <i class="fas fa-trash"></i>
                                       </button>
                                     </div>
                                   </div>
                     
                                       </div>` 
    }
    
} 
document.getElementById("rowData").innerHTML=container
}
function deletebtnpress(index){
Swal.fire({
  title: "Delete Contact?",
  text: `Are you sure you want to delete ${contactlist[index].fullname}? This action cannot be undone.`,
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#dc2626",
  cancelButtonColor: "#6b7280",
  confirmButtonText: "Yes, delete it!",
}).then((result) => {
  if (result.isConfirmed) {
    deletecontact(index)
    Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success",
    timer:1500
  });}
});
}
function deletecontact(i){
contactlist.splice(i,1)
localStorage.setItem("contacts",JSON.stringify(contactlist))
displaycontacts()
}
function searchcontact(){
    var term=searchinput.value
    var container=""
for(var i=0;i<contactlist.length;i++){
    if(contactlist[i].fullname.lowerCase().includes(term.lowerCase())||contactlist[i].phonenumber.includes(term)||contactlist[i].email.includes(term))
    if(photoinput.files[0]){

        container+=`
                       <div class="col-md-6">
     
                   <div class="contact-card">
                     <div class="contact-header">
                       <div
                         class="contact-avatar bg-primary favorite emergency"
                        
                       >
                      <img src="${contactlist[i].photo}" alt="${contactlist[i].fullname}">
                       
     
                       </div>
                       <div class="contact-info">
                         <h4>${contactlist[i].fullname}</h4>
                       </div>
                     </div>
                     <div class="contact-details">
                       <div class="contact-detail phone">
                         <i class="fas fa-phone"></i>
                         <span>${contactlist[i].phonenumber}</span>
                       </div>
                       <div class="contact-detail email">
                         <i class="fas fa-envelope"></i>
                         <span>${contactlist[i].email}</span>
                       </div>
                       <div class="contact-detail address">
                         <i class="fas fa-map-marker-alt"></i>
                         <span>${contactlist[i].address}</span>
                       </div>
                     </div>
                     <div class="contact-tags">
                       <span class="tag family">${contactlist[i].group}</span>
                       <span class="tag emergency">
                         <i class="fas fa-heartbeat"></i> Emergency
                       </span>
                       <span class="tag favorite">
                         <i class="fas fa-star"></i> Favorite
                       </span>
                     </div>
                     <div class="contact-actions">
                       <button class="contact-action call" title="Call">
                         <i class="fas fa-phone"></i>
                       </button>
                       <button class="contact-action email" title="Email">
                         <i class="fas fa-envelope"></i>
                       </button>
                       <button
                         class="contact-action favorite active"
                         title="Favorite"
                       >
                         <i class="fas fa-star"></i>
                       </button>
                       <button
                         class="contact-action emergency active"
                         title="Emergency"
                       >
                         <i class="fas fa-heart"></i>
                       </button>
                       <button class="contact-action" title="Edit">
                         <i class="fas fa-edit"></i>
                       </button>
                       <button  onclick="deletebtnpress(${i})" class="contact-action delete" title="Delete">
                         <i class="fas fa-trash"></i>
                       </button>
                     </div>
                   </div>
     
                       </div>` 
                    }
                    else{
                        container+=`
                                       <div class="col-md-6">
                     
                                   <div class="contact-card">
                                   <div class="contact-header">
                                   <div
                                   class="contact-avatar bg-primary favorite emergency"
                                   
                                   >
                                   
                                   ${contactlist[i].fullname.charAt(0).toUpperCase()}${contactlist[i].fullname.charAt((contactlist[i].fullname.indexOf(" "))+1).toUpperCase()}
                                     
                     
                                       </div>
                                       <div class="contact-info">
                                         <h4>${contactlist[i].fullname}</h4>
                                       </div>
                                     </div>
                                     <div class="contact-details">
                                       <div class="contact-detail phone">
                                         <i class="fas fa-phone"></i>
                                         <span>${contactlist[i].phonenumber}</span>
                                       </div>
                                       <div class="contact-detail email">
                                         <i class="fas fa-envelope"></i>
                                         <span>${contactlist[i].email}</span>
                                       </div>
                                       <div class="contact-detail address">
                                         <i class="fas fa-map-marker-alt"></i>
                                         <span>${contactlist[i].address}</span>
                                       </div>
                                     </div>
                                     <div class="contact-tags">
                                       <span class="tag family">${contactlist[i].group}</span>
                                       <span class="tag emergency">
                                         <i class="fas fa-heartbeat"></i> Emergency
                                       </span>
                                       <span class="tag favorite">
                                         <i class="fas fa-star"></i> Favorite
                                       </span>
                                     </div>
                                     <div class="contact-actions">
                                       <button class="contact-action call" title="Call">
                                         <i class="fas fa-phone"></i>
                                       </button>
                                       <button class="contact-action email" title="Email">
                                         <i class="fas fa-envelope"></i>
                                       </button>
                                       <button
                                         class="contact-action favorite active"
                                         title="Favorite"
                                       >
                                         <i class="fas fa-star"></i>
                                       </button>
                                       <button
                                         class="contact-action emergency active"
                                         title="Emergency"
                                       >
                                         <i class="fas fa-heart"></i>
                                       </button>
                                       <button class="contact-action" title="Edit">
                                         <i class="fas fa-edit"></i>
                                       </button>
                                       <button  onclick="deletebtnpress(${i})" class="contact-action delete" title="Delete">
                                         <i class="fas fa-trash"></i>
                                       </button>
                                     </div>
                                   </div>
                     
                                       </div>` 
    }
    
} 
document.getElementById("rowData").innerHTML=container
}