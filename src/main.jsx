import React from "react";
import ReactDOM from "react-dom/client";
// import users from "./db"
import {
    users,
    products,
    menu,
    employees,
    user,
} from "./db"
console.log(React);

//with jsx rules
let css={color:"red",textAlign:"center"}
let name="ram";
let age=22;
let arr=[10,20,30,40,50];
let arrayObject=[{name:"ram",age:27},{name:"ram",age:27}]


//  Students List
let students = [
  {name:"Ravi", age:21, course:"Java"},
  {name:"Sita", age:22, course:"Python"},
  {name:"Mani", age:20, course:"Web Dev"}
];
let books = [
  {title:"Mahabharat", pages:900, author:"Vyasa"},
  {title:"Ramayan", pages:700, author:"Valmiki"},
  {title:"Gita", pages:300, author:"Krishna"}
];
let cars = [
  {model:"Swift", price:600000},
  {model:"i20", price:800000},
  {model:"Creta", price:1200000}
];
let courses = [
  {name:"Java", duration:"3 Months"},
  {name:"MERN", duration:"4 Months"},
  {name:"Python", duration:"3 Months"}
];
let movies = [
  {movie:"KGF", rating:9.1},
  {movie:"Pushpa", rating:8.5},
  {movie:"Leo", rating:7.9}
];
let emp = [
  {name:"Hari", salary:25000},
  {name:"Raju", salary:32000},
  {name:"Kiran", salary:28000}
];
let fruits = ["Apple","Banana","Orange","Mango"];
let vegetables = [
  {name:"Potato", price:30},
  {name:"Tomato", price:28},
  {name:"Carrot", price:40}
];
let marks = [
  {name:"Rahul", math:89},
  {name:"Priya", math:95},
  {name:"Kiran", math:76}
];
let teachers = [
  {name:"Deepa", subject:"English"},
  {name:"Uma", subject:"Science"},
  {name:"Naveen", subject:"Maths"}
];
let orders = [
  {id:1, item:"Shoes", amount:1500},
  {id:2, item:"Bag", amount:800},
  {id:3, item:"Watch", amount:2000}
];
let patients = [
  {name:"Arun", age:45, status:"Stable"},
  {name:"Pooja", age:32, status:"Critical"},
  {name:"Karthik", age:29, status:"Recovering"}
];
let players = [
  {name:"Dhoni", role:"Keeper"},
  {name:"Kohli", role:"Batsman"},
  {name:"Bumrah", role:"Bowler"}
];
let accounts = [
  {holder:"Suresh", balance:50000},
  {holder:"Anu", balance:78000},
  {holder:"Rohit", balance:150000}
];
let gadgets = [
  {name:"Tablet", price:22000},
  {name:"Smartwatch", price:6000},
  {name:"Camera", price:35000}
];
let courseFee = [
  {course:"Java", fee:10000},
  {course:"Python", fee:8000},
  {course:"FullStack", fee:15000}
];
let countries = [
  {name:"India", code:"IN"},
  {name:"USA", code:"US"},
  {name:"Japan", code:"JP"}
];
let bikes = [
  {brand:"Hero", mileage:60},
  {brand:"Honda", mileage:55},
  {brand:"Royal Enfield", mileage:35}
];
let logins = [
  {user:"admin", lastLogin:"10 AM"},
  {user:"guest", lastLogin:"1 PM"},
  {user:"john", lastLogin:"5 PM"}
];
let cities = [
  {city:"Hyderabad", state:"Telangana"},
  {city:"Mumbai", state:"Maharashtra"},
  {city:"Chennai", state:"Tamil Nadu"}
];
let subjects = [
  {sub:"Maths", teacher:"Naveen"},
  {sub:"Science", teacher:"Uma"},
  {sub:"English", teacher:"Deepa"}
];
let result = [
  {name:"Riya", grade:"A"},
  {name:"Kiran", grade:"B"},
  {name:"Manoj", grade:"A+"}
];
let hotels = [
  {hotel:"Taj", rating:5},
  {hotel:"Ccs", rating:3},
  {hotel:"ITC", rating:4}
];
let online = [
  {name:"Sneha", active:true},
  {name:"Vijay", active:false},
  {name:"Kalyan", active:true}
];
let songs = [
  {song:"Kesariya", length:"3:20"},
  {song:"Naatu Naatu", length:"3:45"},
  {song:"Arabic Kuthu", length:"4:01"}
];
const imageData = [
  { id: 1, url: "https://picsum.photos/300/200?random=1" },
  { id: 2, url: "https://picsum.photos/300/200?random=2" },
  { id: 3, url: "https://picsum.photos/300/200?random=3" },
  { id: 4, url: "https://picsum.photos/300/200?random=4" },
  { id: 5, url: "https://picsum.photos/300/200?random=5" },
  { id: 6, url: "https://picsum.photos/300/200?random=6" },
  { id: 7, url: "https://picsum.photos/300/200?random=7" },
  { id: 8, url: "https://picsum.photos/300/200?random=8" },
  { id: 9, url: "https://picsum.photos/300/200?random=9" },
  { id: 10, url: "https://picsum.photos/300/200?random=10" },
  { id: 11, url: "https://picsum.photos/300/200?random=11" },
  { id: 12, url: "https://picsum.photos/300/200?random=12" },
  { id: 13, url: "https://picsum.photos/300/200?random=13" },
  { id: 14, url: "https://picsum.photos/300/200?random=14" },
  { id: 15, url: "https://picsum.photos/300/200?random=15" }
];
// export default imageData;

let malls=[
    {name:"Sarath city" ,rating:"4.9"},
    {name:"Lulu" ,rating:"3.9"},
    {name:"Inorbit" ,rating:"4.2"},
    {name:"GVK one" ,rating:"3"}
];

const categories = [
  {
    category: "Fast Food",
    items: ["Burger", "Pizza", "Fries"]
  },
  {
    category: "Indian",
    items: ["Biryani", "Paneer", "Dal"]
  }
];


const imageDat= [
  { id: 1, url: "https://picsum.photos/300/200?random=1", title: "Image 1" },
  { id: 2, url: "https://picsum.photos/300/200?random=2", title: "Image 2" },
  { id: 3, url: "https://picsum.photos/300/200?random=3", title: "Image 3" },
  { id: 4, url: "https://picsum.photos/300/200?random=4", title: "Image 4" },
  { id: 5, url: "https://picsum.photos/300/200?random=5", title: "Image 5" },
  { id: 6, url: "https://picsum.photos/300/200?random=6", title: "Image 6" },
  { id: 7, url: "https://picsum.photos/300/200?random=7", title: "Image 7" },
  { id: 8, url: "https://picsum.photos/300/200?random=8", title: "Image 8" },
  { id: 9, url: "https://picsum.photos/300/200?random=9", title: "Image 9" },
  { id: 10, url: "https://picsum.photos/300/200?random=10", title: "Image 10" },
  { id: 11, url: "https://picsum.photos/300/200?random=11", title: "Image 11" },
  { id: 12, url: "https://picsum.photos/300/200?random=12", title: "Image 12" },
  { id: 13, url: "https://picsum.photos/300/200?random=13", title: "Image 13" },
  { id: 14, url: "https://picsum.photos/300/200?random=14", title: "Image 14" },
  { id: 15, url: "https://picsum.photos/300/200?random=15", title: "Image 15" }
];

export default imageDat;


export const restaurantData = [
  {
    id: 1,
    name: "Spice Villa",
    image: "https://picsum.photos/seed/food1/400/300",
    cuisines: ["Indian", "Chinese"],
    rating: 4.4,
    deliveryTime: "30 mins",
    costForTwo: 250,
    offer: "20% OFF"
  },
  {
    id: 2,
    name: "Burger Hub",
    image: "https://picsum.photos/seed/food2/400/300",
    cuisines: ["Burgers", "Fast Food"],
    rating: 4.2,
    deliveryTime: "25 mins",
    costForTwo: 300,
    offer: "FREE Delivery"
  },
  {
    id: 3,
    name: "Pizza Town",
    image: "https://picsum.photos/seed/food3/400/300",
    cuisines: ["Italian", "Pizza"],
    rating: 4.6,
    deliveryTime: "35 mins",
    costForTwo: 400,
    offer: "₹100 OFF"
  }
];


const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
    padding: "20px"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover"
  },
  body: {
    padding: "12px"
  },
  title: {
    margin: "0",
    fontSize: "16px"
  },
  text: {
    fontSize: "13px",
    color: "#666"
  }
};

let element=<>
  <h1 style={css}>Welcome to <br/>React</h1>
  <p>Lorem ipsum dolor sit amet consectetur.</p>
  <button>click me</button>
  <ul>
    {arr.map(items=><li>{items}</li>)}
  </ul>
  <ul> 
    {arrayObject.map(obj=>
      <>
      <li>{obj.name}</li>
      <li>{obj.age}</li>
      </>
    )}
  </ul>
  <ul>
    {users.map(obj=>
    <li>{obj.name}-{obj.age}-{obj.course}</li>
    )}
  </ul>

  <>
  {products.map(prod=>
     <>
     <h2>{prod.name}</h2>
     <p><b>Price:</b>{prod.price}</p>
     <p><b>Status:</b>{prod.inStock?"Available":"Out of stock"}</p>
     </>
  )}
  </>
  <ul>
    {menu.map(menu=><li>{menu.item} - {menu.price} - {menu.veg?"Veg🟢":"NonVeg🔴"}</li>)}
  </ul>
  {employees.map(emp=>
    <>
    <h2>{emp.name}</h2>
    <ul>
      {emp.skils.map(sk=>
        <li>{sk}</li>
      )}
    </ul>
    </>
  )}
  <>
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
          {user.map(us=>
            <>
            <tr>
            <td>{us.name}</td>
            <td>{us.email}</td>
            <td>{us.role}</td>
            </tr>
            </>
          )}
      </tbody>
    </table>
    </>
    <h1>Students List</h1>
   {students.map(stu=>
   <p>{stu.name} - {stu.age} - {stu.course}</p>
   )} 
   <h1>Books Data</h1>
   {books.map(b=>
   <p>{b.title} - {b.pages} - {b.author}</p>
   )}
   <h1>Cars</h1>
   {cars.map(c=>
    <p>{c.model} ➡ ₹{c.price}</p>
   )}
   <h1>Course</h1>
   {courses.map(co=>
   <p>{co.name} - {co.duration} </p>
   )}
   <h1>Movies</h1>
   {movies.map(m =>
   <p>{m.movie} ⭐ {m.rating}</p> 
   )}
   <h1>Employees Salary</h1>
   {emp.map(e =>
   <p>{e.name} → ₹{e.salary}</p>
   )}
   <h1>Fruits</h1>
    {fruits.map(f =>
    <p>{f}</p>
    )}  
    <h1>Vegetables</h1>
  {vegetables.map(v => <p>{v.name} - {v.price}/kg</p>)}

  <h1>Students Marks</h1>
  {marks.map(m => <p>{m.name} → {m.math}</p>)}

  <h1>Teachers</h1>
  {teachers.map(t => <p>{t.name} - {t.subject}</p>)}

  <h1>Orders</h1>
  {orders.map(o => <p>Order #{o.id} → {o.item} → ₹{o.amount}</p>)}

  <h1>Patients</h1>
  {patients.map(p => <p>{p.name} ({p.age}) - {p.status}</p>)}

  <h1>Sports Players</h1>
  {players.map(pl => <p>{pl.name} - {pl.role}</p>)}

  <h1>Bank Accounts</h1>
  {accounts.map(a => <p>{a.holder} → ₹{a.balance}</p>)}

  <h1>Products List</h1>
  {gadgets.map(g => <p>{g.name} - {g.price}</p>)}

  <h1>Courses With Fees</h1>
  {courseFee.map(c => <p>{c.course} → ₹{c.fee}</p>)}

  <h1>Countries</h1>
  {countries.map(c => <p>{c.name} ({c.code})</p>)}

  <h1>Bikes</h1>
  {bikes.map(b => <p>{b.brand} → {b.mileage} kmpl</p>)}

  <h1>Login Users</h1>
  {logins.map(l => <p>{l.user} logged in at {l.lastLogin}</p>)}

  <h1>Cities</h1>
  {cities.map(c => <p>{c.city} - {c.state}</p>)}

  <h1>Subjects</h1>
  {subjects.map(s => <p>{s.sub} by {s.teacher}</p>)}

  <h1>Exam Results</h1>
  {result.map(r => <p>{r.name} → {r.grade}</p>)}

  <h1>Hotels</h1>
  {hotels.map(h => <p>{h.hotel} {"★".repeat(h.rating)}</p>)}

  <h1>Online Users</h1>
  {online.map(o => <p>{o.name} - {o.active ? "Online ✔" : "Offline ✖"}</p>)}

  <h1> Music Playlist</h1>
  {songs.map(s => <p>{s.song} ({s.length})</p>)}

  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {imageData.map((img) => (
        <img
          key={img.id}
          src={img.url}
          alt={`dummy-${img.id}`}
          width="150"
        />
      ))}
    </div>

    <div style={styles.container}>
      {imageDat.map((img) => (
        <div key={img.id} style={styles.card}>
          <img src={img.url} alt={img.title} style={styles.image} />

          <div style={styles.body}>
            <h3 style={styles.title}>{img.title}</h3>
            <p style={styles.text}>Dummy image description</p>
          </div>
        </div>
      ))}
    </div>

      {restaurantData.map((res) => (
  <div key={res.id} className="card">
    <img src={res.image} alt={res.name} />
    <h3>{res.name}</h3>
    <p>{res.cuisines.join(", ")}</p>
    <span>⭐ {res.rating}</span>
  </div>
))}

</>
let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(element);