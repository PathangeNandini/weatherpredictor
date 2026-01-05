const weatherform = document.querySelector(".weatherform");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey = "7012ddc84e15352b383e4c60b8be67d1";

weatherform.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityinput.value;

    if(city){
        try{
            const wd= await getweatherdata(city);
            displayweatherinfo(wd);
        }
        catch(error){
            console.error(error);
            displayerror(error);
        }
    }
    else{
        displayerror("please enter a city");
    }
});

async function getweatherdata(city) {
    const apiurl =`http://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=7012ddc84e15352b383e4c60b8be67d1`;
    const response = await fetch(apiurl);
    if(!response.ok){
        throw new Error("Could not fetch weather data");
    }
    return await response.json();
}

function displayweatherinfo(data){
    const {name: city, main:{temp, humidity},weather:[{description, id}]}=data;
    card.textContent="";
    card.style.display="flex";

    const cd=document.createElement("h1");
    const td=document.createElement("p");
    const hd=document.createElement("p");
    const dd=document.createElement("p");
    const we=document.createElement("p");
    cd.textContent=city;
    td.textContent=`${(temp-273.15).toFixed(1)}°C`;
    hd.textContent=`Humidity: ${humidity}%`;
    dd.textContent=description;
    we.textContent=getweatheremoji(id);

    td.classList.add("tempdisplay");
    cd.classList.add("citydisplay");
    hd.classList.add("humiditydisplay");
    dd.classList.add("descdisplay");
    we.classList.add("weatheremoji");

    card.appendChild(cd);
    card.appendChild(td);
    card.appendChild(hd);
    card.appendChild(dd);
    card.appendChild(we);
}

function getweatheremoji(weatherid){
    switch(true){
        case(weatherid >=200 && weatherid <300):
            return "⛈️⛈️";
        case(weatherid >=300 && weatherid <400):
            return "🌧️🌧️";
        case(weatherid >=400 && weatherid <600):
            return "🌧️";
        case(weatherid >=600 && weatherid <700):
            return "❄️";
        case(weatherid >=700 && weatherid <800):
            return "☃️";
        case(weatherid === 800 ):
            return "☀️";
        case(weatherid >=801 && weatherid < 810):
            return "☁️";
        default :
            return "❓";
    }
}
 
function displayerror(message){
    const ed =document.createElement("p");
    ed.textContent = message;
    ed.classList.add("errordisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(ed);
}