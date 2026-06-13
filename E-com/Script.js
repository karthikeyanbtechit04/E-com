// Address page js
        const address_page=document.getElementById("one");
        const show_address=document.getElementsByClassName("account-logo")[0];
        const close_address=document.getElementsByClassName("close")[0];
        show_address.addEventListener("click",()=>{
        if(window.innerWidth <=740){
           address_page.style.left=0+"%";
          address_page.style.transition=0.20+"s"+" "+ "ease-in-out" +" "+"all" ;   
          }
          else{
          address_page.style.left=65 +"%";
          address_page.style.transition=0.20+"s"+" "+ "ease-in-out" +" "+"all" ;
        }})
        
        close_address.addEventListener("click",()=>{
          address_page.style.left=100 +"%";
          address_page.style.transition=0.20+"s"+" "+ "ease-in-out" +" "+"all" ;
          
        })
    var datas=[{Acamonut:"600",Amonut:"500",Disconut:"10",Id:"1",Image:"./Image/7.png",Name:"Roll caps",Type:"night",product_amonut:"500",qty:1},
               {Acamonut:"200",Amonut:"160",Disconut:"12",Id:"2",Image:"./Image/1.jpg.jpeg",Name:"CHIT PUT (10 PCS)",Type:"night",product_amonut:"160",qty:1},
               {Acamonut:"1200",Amonut:"1100",Disconut:"20",Id:"3",Image:"./Image/14.png",Name:"ELECTRIC STONES",Type:"night",product_amonut:"1000",qty:1},
               {Acamonut:"300",Amonut:"250",Disconut:"10",Id:"4",Image:"./Image/23.jpg.jpeg",Name:"HAPPINESS ",Type:"day",product_amonut:"250",qty:1},
               {Acamonut:"700",Amonut:"600",Disconut:"30",Id:"5",Image:"./Image/232.jpg",Name:"ECO DELUXE",Type:"day",product_amonut:"600",qty:1}
    ];
    var originaldata=[{Acamonut:"600",Amonut:"500",Disconut:"10",Id:"1",Image:"./Image/7.png",Name:"Roll caps",Type:"night",product_amonut:"500",qty:1},
               {Acamonut:"200",Amonut:"160",Disconut:"12",Id:"2",Image:"./Image/1.jpg.jpeg",Name:"CHIT PUT (10 PCS)",Type:"night",product_amonut:"160",qty:1},
               {Acamonut:"1200",Amonut:"1100",Disconut:"20",Id:"3",Image:"./Image/14.png",Name:"ELECTRIC STONES",Type:"night",product_amonut:"1000",qty:1},
               {Acamonut:"300",Amonut:"250",Disconut:"10",Id:"4",Image:"./Image/23.jpg.jpeg",Name:"HAPPINESS ",Type:"day",product_amonut:"250",qty:1},
               {Acamonut:"700",Amonut:"600",Disconut:"30",Id:"5",Image:"./Image/232.jpg",Name:"ECO DELUXE",Type:"day",product_amonut:"600",qty:1}
    ];
renderdata();
// filter funtion

function cracker_amonut_filter(){
    let user_amonut_data=document.getElementById("product_amonut_user").value;
     if(user_amonut_data==="0"){
         datas=originaldata;
          renderdata();
     }
     if(user_amonut_data==="1"){
           datas=originaldata.filter(item => item.Amonut >0 && item.Amonut <=500);
           renderdata();
     }
     if(user_amonut_data==="2"){
           datas=originaldata.filter(item => item.Amonut >500 && item.Amonut <=1000);
           renderdata();
     }
     if(user_amonut_data==="3"){
           datas=originaldata.filter(item => item.Amonut >1000);
           renderdata();
     }
} 

// Day and Nigth filter
function typeofcracker(){
       let user_amonut_data=document.getElementById("day_and_night").value;
     if(user_amonut_data==="allitem"){
         datas=originaldata;
         renderdata();
     }
     if(user_amonut_data==="Day"){
           datas=originaldata.filter(item =>item.Type=="day")
           renderdata();
     }
     if(user_amonut_data==="Night"){
           datas=originaldata.filter(item => item.Type=="night");
           renderdata();
     }
}
function renderdata(){    
     let htmldata="";
     datas.forEach((item,index) => {
          htmldata +=`
                   <div class="product-box">
                <!-- animation -->
                <div class="offer-value">${item.Disconut}%</div>
                <div class="company-name">SVG</div>
                <img class="product-image" src="${item.Image}" alt="">
                <div class="star">
                    <img src="./Image/star.png" alt="">
                    <img src="./Image/star.png" alt="">
                    <img src="./Image/star.png" alt="">
                    <img src="./Image/star.png" alt="">
                    <img src="./Image/star.png" alt="">
                </div>
                <p class="user_input_value">${item.Name}</p>
                <div class="amonut-box">
                    <div class="amonut">
                        <img src='./Image/rupee.svg' alt="">
                        <span>${item.product_amonut}</span>
                    </div> 
                    <div class="amonut-less">
                        <img src="./Image/rupee.svg" alt="">
                        <span>${item.Acamonut}</span>
                        <hr>
                    </div>
                </div>
                   <div class="quantity-box">
                    <img onclick="product_decress(${index})" src="./Image/remove.svg" alt="">
                    <span id="product_value">${item.qty}</span>
                    <img  onclick="product_incress(${index})" class="addtion-product" src="./Image/add product.svg" alt="">
                </div>
                <button onclick='addToCart(${index})'>Add Cart</button>
            </div>
         `
    });
     document.getElementById("productContainer").innerHTML=htmldata;     
} 
  

// incress and decress funtion
        function product_incress(e){ 
          datas[e].qty++;
         datas[e].product_amonut=datas[e].Amonut * datas[e].qty;
          renderdata();
        }
        function product_decress(e){ 
          if(datas[e].qty==1){
            alert("Enter Product Quantity");
          }  
          else{
              datas[e].qty--;
               datas[e].product_amonut=datas[e].product_amonut-datas[e].Amonut;
          renderdata();
          }
    }

   var product_count=0;
function addToCart(index) {
 let item = datas[index];
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    ++product_count;
    document.getElementById("product_count").innerText=`Total Item : ${product_count}`;
   alert("Successfully added to cart.......!")
  }

// Search funtion 

function  handle_search(){
   var user_input_value=document.getElementById("user_input").value.toLowerCase();
   var product_item= document.querySelectorAll(".product-box");
   product_item.forEach((item)=>{
              if (item.getElementsByTagName("p")[0].innerText.toLowerCase().includes(user_input_value)) {
                 item.style.display = "";
               } else {
               item.style.display = "none";
         }
       
   })


}
function goto_product(){
   document.getElementById("search_box").scrollIntoView({ behavior: 'smooth' });
}


function goto_page(){
    window.location.href = "index.html";
}

function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}