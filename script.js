let productName = document.getElementById('productname');
let price = document.getElementById('price');
let ads = document.getElementById('ads');
let tax = document.getElementById('tax');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let create=document.getElementById('create');
let category =document.getElementById('Category');
let count =document.getElementById('count')
let tabel= document.getElementById('body');

let mood ='creat';
let tmp;

function getPrice(){

  if(price.value != ''){
    let result = (+price.value + +ads.value + +tax.value)- +discount.value;
    total.innerHTML= result;
    total.style.background="green";
  }else{
    total.innerHTML='';
      total.style.background=" rgb(230, 24, 24)";
  }



}


let pro ;

if(localStorage.products != null){
  pro = JSON.parse(localStorage.products);
}else{
  pro=[]
}
create.onclick=function (){

let products={

productName :productName.value ,
price : price.value,
ads : ads.value,
tax : tax.value,
discount : discount.value,
total :total.innerHTML ,

category :category.value,
count : count.value,
}

if(mood ==='creat'){
if(products.count > 1){
for(let i=0;i<products.count ;i++){
pro.push(products);
}
}else{
  
 pro.push(products);

}

}else{
  pro[ tmp ]= products;
  mood='crate';
  count.style.display='block';
  create.innerHTML='Create';
}
localStorage.setItem("products",JSON.stringify(pro));


clear();

showData();

}


function clear(){
  productName.value='';
  price.value='';
  tax.value='';
  ads.value='';
  discount.value='';
  category.value='';
  count.value='';
  total.innerHTML='';

}




function showData(){
  getPrice();
let Tabel=``;
  for(let i=0 ; i<pro.length;i++){
   Tabel += `
   
  <tr>
  <td>${i}</td>
  <td>${pro[i].productName}</td>
  <td>${pro[i].price}</td>
  <td>${pro[i].ads}</td>
  <td>${pro[i].tax}</td>
  <td>${pro[i].discount}</td>
  <td>${pro[i].total}</td>
  <td>${pro[i].category}</td>
  <td>${pro[i].count}</td>
  <td><button onclick="delet(${i})" id="del">Delete</button></td>
  <td><button  onclick="update(${i})" id="up">update</button></td>
  </tr>
   `


}

tabel.innerHTML = Tabel;
let btndelall =document.getElementById('delAll');
if(pro.length>0){
btndelall.innerHTML=`<button onclick="deleteAll()" id="dellAll">DeleteAll(${pro.length})</button>`
}else{
  btndelall.innerHTML ='';
}
}


function delet(i){

  pro.splice(i,1);
  localStorage.products= JSON.stringify(pro);
  showData();
}

function deleteAll(){
  localStorage.clear();
  pro.splice(0);
  showData();
}




function update(i){
productName.value=pro[i].productName;
price.value =pro[i].price
tax.value=pro[i].tax;
ads.value=pro[i].ads;
discount.value=pro[i].discount;
total.value=pro[i].total;
getPrice();

scroll({top:0 , behavior:"smooth",});
count.style.display= 'none';
create.innerHTML='Ubdate';
mood='ubdate'
tmp = i;
}
  showData();