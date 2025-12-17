import React from "react";
import "./App.css";

import card1 from "./assets/Link.png";
import card2 from "./assets/1.jpg";
import card3 from "./assets/2.jpg";
import card4 from "./assets/3.jpg";
import card5 from "./assets/4.jpg";

import name1 from "./assets/5.png";
import name2 from "./assets/6.png";

import book1 from "./assets/8.png";
import book2 from "./assets/9.png";
import book3 from "./assets/10.png";
import book4 from "./assets/11.png";

import mouse1 from "./assets/13.png";
import mouse2 from "./assets/14.png";
import mouse3 from "./assets/15.png";
import mouse4 from "./assets/16.png";

const App = () => {
  const category = [
    { name: "T-shirt", img: card1 },
    { name: "Long-sleeves", img: card2 },
    { name: "Sweater", img: card3 },
    { name: "Hoodies", img: card4 },
    { name: "Tanktop", img: card5 },
  ];

  const category2 = [
    { img: name1 },
    { img: name2 },
  ];

  const category3 = [
    { name: "Zone Sweatshirt", img: book1, price: 50 },
    { name: "Zoo Mens T-shirt", img: book2, price: 68 },
    { name: "Toddler T-shirt", img: book3, price: 26 },
    { name: "Fine Jersey Tee", img: book4, price: 31 },
  ];
  
const category4 = [
{name: "Adult Quantity Tee", img:mouse1,price: 20 },
{name: "All-Over-Print Hoodie" , img: mouse2 , price: 30},
{name: "AOP Cut & Sew Tee" , img: mouse3 , price: 25},
{name: "Fine Jersey Tee" , img: mouse4 , price: 18},
];


  return (
    <>
      <h1 className="title">Shopping by Categories</h1>

      <div className="ota">
        {category.map((item, index) => (
          <div className="category" key={index}>
            <img src={item.img} alt={item.name} />
            <h2>{item.name}</h2>
          </div>
        ))}
      </div>

      <div className="ota2">
        {category2.map((item, index) => (
          <div className="category2" key={index}>
            <img src={item.img} alt="banner" />
          </div>
        ))}
      </div>

      <h1 className="title2">New Arrivals</h1>

      <div className="ota3">
        {category3.map((item, index) => (
          <div className="category3" key={index}>
            <img src={item.img} alt={item.name} />
             <h2>{item.name}</h2>
            <h3>${item.price}</h3>
           
          </div>
        ))}
      </div>

      <h1 className="title3">Hot under $39</h1>

<div className="ota3">
        {category4.map((item, index) => (
          <div className="category3" key={index}>
            <img src={item.img} alt={item.name} />
            <h2>{item.name}</h2>
            <h3>${item.price}</h3>
          </div>
        ))}
      </div>


    </>
  );
};

export default App;
