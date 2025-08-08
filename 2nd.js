let cars = [
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "KIA Sportage 2020 AWD for Sale",
      price: "66.95",
      city: "Lahore",
      province: "Punjab",
      model: "2020",
      milage: "23,000km",
      type: "Petrol",
      power: "1300cc",
      gear: "Automatic",
    },
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "BMW",
      price: "66.95",
      city: "Swat",
      province: "KPK",
      model: "2024",
      milage: "23,000km",
      type: "23,000km",
      power: "1300cc",
      gear: "Automatic",
    },
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "honda",
      price: "66.95",
      city: "karachi",
      province: "Sindh",
      model: "2024",
      milage: "23,000km",
      type: "23,000km",
      power: "1300cc",
      gear: "Automatic",
    },
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "Toyota",
      price: "66.95",
      city: "Swat",
      province: "KPK",
      model: "2024",
      milage: "23,000km",
      type: "23,000km",
      power: "1300cc",
      gear: "Automatic",
    },
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "honda",
      price: "76.95",
      city: "Skardu",
      province: "GB",
      model: "2024",
      milage: "23,000km",
      type: "23,000km",
      power: "1300cc",
      gear: "Automatic",
    },
    {
      image:
        "https://cache3.pakwheels.com/ad_pictures/1121/tn_kia-sportage-awd-2020-112115959.webp",
      title: "Civic",
      price: "86.95",
      city: "Queta",
      province: "Bolochistan",
      model: "2024",
      milage: "23,000km",
      type: "23,000km",
      power: "1300cc",
      gear: "Automatic",
    },
  ];


  // step #1
  function displayCars(a) {
    let listCard = document.getElementById("list-card");
    listCard.innerHTML = "";
    a.forEach((car, index) => {
      listCard.innerHTML += `
                  <div class="row bg-white my-4 border border-danger-subtle border-3 rounded-4 py-4 px-3">
                        <div class="col-2">
                          <img class="img-fluid rounded-4" src="${car.image}" alt="">
                        </div>
                        <div class="col-8">
                          <div class="">
                              <h3>        ${car.title}</h3>
                            </div>
                            
                            <div class="col-3">
                              <div class="price-details generic-dark-grey">
  
                              PKR ${car.price} <span>lacs</span>
                        </div>
                        <div class="col-6">
                            <div>${car.city}</div>
  
                          </div>
                          <div class="col-12">
                            <ul class="d-flex list-unstyled d-flex">
                              <li class="px-1 ">${car.model}</li>
                              <li class="px-1 ">${car.milage}</li>
                              <li class="px-1 ">${car.type}</li>
                              <li class="px-1 ">${car.power}</li>
                              <li class="px-1 ">${car.gear}</li>
                            </ul>
  
                          </div>
                      </div>
    
                          </div>
                          
                          
                          <div class="row">
                            <div class="col-8">
                              
                            </div>
                            <div class="col-4">
                            <button  onclick ="EditBtn(${index})" type="button" class="btn btn-outline-info" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Edit
                            </button>
                            </svg>
                            <button onclick="Deletebtn(${index})" type="button" class="btn btn-outline-warning">Delete
                            </button>
                          </div>
                          </div>
                        </div>
  
                      </div>
          `;
    });
  }
  displayCars(cars);






  // step#2
  function EditBtn(id) {

    let index1 = document.getElementById("title");
  
let index2 = document.getElementById("price");
let index3 = document.getElementById("city");
let index4 = document.getElementById("province");
let index5 = document.getElementById("model");
let index6 = document.getElementById("milage");
let index7 = document.getElementById("type");
let index8 = document.getElementById("power");
let index9 = document.getElementById("gear");
    

index1.value = cars[id].title;
index2.value = cars[id].price;
index3.value = cars[id].province;
index4.value = cars[id].city;
index5.value = cars[id].power;
index6.value = cars[id].model;
index7.value = cars[id].type;
index8.value = cars[id].milage;
index9.value = cars[id].gear;


document.getElementById("update").style.display = "block";
  document.getElementById("saveButton").style.display = "none";

  const updateButton = document.getElementById("update");
  updateButton.onclick = function () {
    updatebtn(id);
  };
  displayCars(cars);


}




// step #3
function Deletebtn(index) {
  cars.splice(index, 1)
  
  displayCars(cars)
}







// step#4
function addCars () {
  let carImage = document.getElementById("car-Image").files[0];
  let index1 = document.getElementById("title");
  
  let index2 = document.getElementById("price");
  let index3 = document.getElementById("city");
  let index4 = document.getElementById("province");
  let index5 = document.getElementById("model");
  let index6 = document.getElementById("milage");
  let index7 = document.getElementById("type");
  let index8 = document.getElementById("power");
  let index9 = document.getElementById("gear");



  
  

  

cars.unshift({
     image: carImage ? URL.createObjectURL(carImage) : null,
     title: index1.value,
     
     price: index2.value,
     city: index3.value,
     province: index4.value,
     model: index5.value,
     milage: index6.value,
     type: index7.value,
     power: index8.value,
     gear: index9.value,
})


 
displayCars(cars);



}













// step#5
function clearForm() {

  const form = document.getElementById('carForm');

  form.reset(); 
  
}

  




// step#6
function updatebtn(index) {
  let index1 = document.getElementById("title");
let index2 = document.getElementById("price");
let index3 = document.getElementById("city");
let index4 = document.getElementById("province");
let index5 = document.getElementById("model");
let index6 = document.getElementById("milage");
let index7 = document.getElementById("type");
let index8 = document.getElementById("power");
let index9 = document.getElementById("gear");

  if (index >= 0 && index < cars.length) {
    cars[index].title = index1.value;
    cars[index].price = index2.value;
    cars[index].city = index3.value;
    cars[index].province = index4.value;
    cars[index].model = index5.value;
    cars[index].milage = index6.value;
    cars[index].type = index7.value;
    cars[index].power = index8.value;
    cars[index].gear = index9.value;

    var imageInput = document.getElementById("car-Image");
    if (imageInput && imageInput.files.length > 0) {
      const file = imageInput.files[0];
      const reader = new FileReader();
      reader.onload = function (e) {
        cars[index].image = e.target.result;
        displayCars(cars);
      };
      reader.readAsDataURL(file);
    } else {
      displayCars(cars);
    }

  
  } 
      
}





//  step#7
function filterCars () {

let searchInput = document.getElementById ("searchInput");

let provinceCheck = document.getElementsByName("province");

let store = [];

provinceCheck.forEach((element)=> {
  if (element.checked){
    store.push(element.value.toLowerCase());
  }

});

let filterCars = cars.filter((car) =>{
  return (
    (car.title.toLowerCase().includes(searchInput.value.toLowerCase()) ||
    car.model.toLowerCase().includes(searchInput.value.toLowerCase())) && (
      store.includes(car.province.toLowerCase()) || store.length ==0
    )
  )
  

})

displayCars(filterCars);


}



// step #8
let searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", filterCars);



// step# 9
document.querySelectorAll(".Province-checkbox").forEach((el) => {
  el.addEventListener("change", filterCars);
});




// step#10
function sortCars(option) {
  const [property, order] = option.split("-"); 

  cars.sort((a, b) => {
    const valueA = property === "price" ? parseFloat(a[property]) : a[property].toLowerCase();
    const valueB = property === "price" ? parseFloat(b[property]) : b[property].toLowerCase();

    if (order === "asc") {
      return valueA > valueB ? 1 : -1; 
    } else { // order === "desc"
      return valueA < valueB ? 1 : -1; 
    }
  });

  displayCars(cars);
}

document.getElementById("sortOptions").addEventListener("change", (e) => {
  sortCars(e.target.value);
});

displayCars(cars);





// step#11
const addButton = document.getElementById('addd');

const saveButton = document.getElementById('saveButton');
const updateButton = document.getElementById('update');

addButton.addEventListener('click', () => {
 
  updateButton.style.display = 'none';
  saveButton.style.display = 'block';
});





// function sorting (){
//   const sortOption = document.getElementById("sortOptionss").value;
//   if(sortOption==="price-asc"){
//     cars.sort((a, b)=> a.index2 - b.index2);
//   }else if(sortOption === "price-desc"){
//     cars.sort((a, b)=> b.index2 - a.index2)
//   }
//   displayCars(cars);

// }

