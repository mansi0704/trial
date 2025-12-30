
let users=[
  {name:"ram",age:21,course:"web"},
  {name:"sita",age:22,course:"java"},
  {name:"rav",age:23,course:"sql"}
];
let products=[
  {id:1,name:"Laptop",price:55000,inStock:true},
  {id:2,name:"Mobile",price:18000,inStock:false},
  {id:3,name:"HeadPhones",price:2000,inStock:true}
]
let menu=[
  {id:1,item:"Burger",price:120,veg:false},
  {id:2,item:"paneer piza",price:250,veg:true},
  {id:3,item:"French fries",price:90,veg:true}
]
let employees=[
  {id:1,name:"Raj",skils:["HTML","CSS","JS"]},
  {id:2,name:"Anitha",skils:["React","Node"]}
]
let user=[
  {id:1,name:"Asha",email:"asha@gmail.com",role:"Admin"},
  {id:2,name:"Ravi",email:"ravi@gmail.com",role:"User"},
  {id:3,name:"Neha",email:"neha@gmail.com",role:"Editor"}
]
// oone per file default export
// export default users
// more than one file named export
export{users,products,menu,employees,user}