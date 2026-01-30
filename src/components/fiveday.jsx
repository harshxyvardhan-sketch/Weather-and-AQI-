// This file is all about displaying a 5-day weather forecast component in React
import React from "react";

const FiveDayForecast = ({ forecastData }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
    }).format(date);
  };

  // Pick one forecast per day (real 5-day logic)
const dailyForecast = [];
const usedDates = new Set();
const today = new Date().toDateString();


forecastData.list.forEach(item => {
  const date = new Date(item.dt * 1000).toDateString();

  if (date === today) return;

  if (!usedDates.has(date)) {
    usedDates.add(date);
    dailyForecast.push(item);
  }
});

// Only keep 5 days
const fiveDayForecast = dailyForecast.slice(0, 5);// Only keep 5 days


  return (
    <div
      style={{
        backgroundColor: "#4B5563",
        color: "white",
        borderRadius: "0.5rem",
        width: "200px",
        paddingLeft: "15px",
        paddingRight:'15px',
        paddingTop: "15px",
        paddingBottom: "5px",
      

        
      }}
    >
      {fiveDayForecast.map((item, index) => (

        <div
          key={index}
          style={{
            marginBottom: "18px",
            display: "grid",
            gridTemplateColumns: "45px 70px 1fr",// 45 - grid width , 70 - date width , 1fr - description width  [like -clear sky] 
            alignItems: "center",
            columnGap: "10px",
          }}
        >
          <div>
            <div style={{ fontSize: "15px", fontWeight: "bold", textAlign: "center" }}>
              {Math.round(item.main.temp)}°c {/* round of temperature rounded to nearest integer */}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "bold" }}>
              {formatDate(item.dt_txt)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "15px" }}>
              {item.weather[0].description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FiveDayForecast;