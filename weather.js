    
let btn=document.getElementById("btn1");
let res=document.getElementById("div1");
btn.addEventListener("click",getdata);
async function getdata(){
    let city=document.getElementById("input1").value;
        const apikey= "eaf3e69c21c461aa796bdf5cace64b9d";

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
if(city===""){
    res.innerHTML="<p>Please enter a city name</p>";
    return;
}
try{
 let response=await fetch(url);

    if(!response.ok){
        throw new Error("City not Found");
    }
    let data=await response.json();
    console.log(response);
    console.log(typeof(response));
    console.log(data);
    console.log(typeof(data));
        let rainfall = data.rain ? (data.rain["1h"] || data.rain["3h"]) : "No rain";
    res.innerHTML=`<p>City Name : ${data.name}</p>
    <p>Latitude : ${data.coord.lat} , Longitude : ${data.coord.lon}</p>

    <p>Temperature : ${data.main.temp}</p><p>Humidity : ${data.main.humidity}</p><p>Rainfall : ${rainfall}</p>`;
}
catch(error){
    res.innerHTML=`<p>${error.message}</p>`;
} 
  
}