import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Axios from "axios";
import { IoSearch } from "react-icons/io5";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState("");
  console.log(data);

  const fetchData = async () => {
    try {
      const response = await Axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9f6822a2c0781eb3e5ff3ceafbb963bc&units=metric` // Fixed backticks for template literals
      );
      setData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Please Enter City Name Correctly");
    }
  };

  return (
    <section className="py-40">
      <div className="2xl:container mx-auto w-[100%]">
        <div className="mx-auto md:w-[30%]  w-[90%]">
          <div className="flex flex-col justify-center items-center gap-9 bg-white px-4 py-20 rounded-lg">
            <h1 className="font-[Inter] font-[900] text-[#3E5F44] text-[36px]">Weather App</h1>
            <div className='flex flex-row justify-center items-center gap-4'>
              <input 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-white rounded-[100px] border-solid border-[#3E5F44] border-[3px] text-[20px] text-[#3E5F44] px-10 py-2"
                spellCheck="false"
                placeholder="Search"
                type="text"
              />
              <button className='bg-white rounded-[100px] border-[#3E5F44] border-solid border-[3px] text-[25px] text-[#3E5F44] px-2 py-2' onClick={fetchData}><IoSearch /></button>
            </div>
            {data && (
              <section className='mx-auto w-[100%]'>
                <div className="container-1 bg-white flex flex-col justify-center items-center gap-7  rounded-lg">
                  <h1 className="city-name text-[30px] text-[#3E5F44] font-[Roboto] font-[900]">{data.name}, {data.sys.country}</h1>
                  <div className="weather-info text-[25px] text-[#3E5F44] font-[Roboto] font-[900]">
                    <div className="temp-main">{Math.round(data.main.temp)}°C</div>
                    <div className="coordinator">
                      <div>Lat - {data.coord.lat}</div>
                      <div>Lon - {data.coord.lon}</div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
      <div>
      </div>
    </section>
  );
};



export default App;
