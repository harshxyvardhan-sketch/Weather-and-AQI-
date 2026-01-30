import AirIcon from "@mui/icons-material/Air";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import InvertColorsIcon from "@mui/icons-material/InvertColors";
import HighlightBox from "./Highlightbox";
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompressIcon from '@mui/icons-material/Compress';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';

const TodayHighlights = ({ weatherData, airQualityData }) => {
  const { main, wind, visibility, sys } = weatherData;
  const airQualityIndex = airQualityData?.main?.aqi; // Accessing aqi from airQualityData.main
  const { pm2_5, pm10, co, no2, o3 } = airQualityData?.components || {};


  const renderAirQualityDescription = (aqi) => {
    switch (aqi) {
      case 1:
        return "Good";
      case 2:
        return "Fair";
      case 3:
        return "Moderate";
      case 4:
        return "Poor";
      case 5:
        return "Very Poor";
      default:
        return "Unknown";
    }
  };
  const getAqiColor = (aqi) => {
  switch (aqi) {
    case 1:
      return "#22c55e"; // green - Good
    case 2:
      return "#84cc16"; // light green - Fair
    case 3:
      return "#eab308"; // yellow - Moderate
    case 4:
      return "#f97316"; // orange - Poor
    case 5:
      return "#ef4444"; // red - Very Poor
    default:
      return "#6b7280"; // gray
  }
};


  const highlights = [
    { title: "Humidity", value: `${main.humidity}%`, Icon: InvertColorsIcon },
    {
      title: "Pressure",
      value: `${main.pressure} hPa`,
      Icon: CompressIcon,
    },
    {
      title: "Visibility",
      value: `${visibility / 1000} km`, 
      Icon:  VisibilityIcon,
    },
    {
      title: "Feels Like",
      value: `${main.feels_like}°C`,
      Icon: DeviceThermostatIcon,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#4B5563",
        color: "white",
        width: "840px",
        borderRadius: "0.5rem",
        padding: "30px",
      }}
    >
      <div style={{ fontSize: "20px" }}>Today's Highlights</div>
      <div
        style={{
          display: "flex",
          gap: "18px",
        }}
      >
        <div
          style={{
            backgroundColor: "#374151",
            color: "white",
            padding: "1rem",
            borderRadius: "0.5rem",
            marginTop: "11px",
            width: "370px",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "22px",
              }}
            >
              <p>Air Quality Index</p>
              <div
                style={{
                  padding: "4px 10px",
                  fontSize: "14px",
                  fontWeight: "bold",
                  backgroundColor: getAqiColor(airQualityIndex),
                  color: "white",
                  borderRadius: "999px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {airQualityIndex} ({renderAirQualityDescription(airQualityIndex)})
              </div>
            </div>
            <div>
              <AirIcon style={{ fontSize: "35px" }} />
              <div
                style={{
                  marginTop: "1rem",
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: "10px",
                }}
              >
                <div>
                  <p style={{ fontWeight: "bold" }}>PM2.5</p>
                  <p>{pm2_5 ? Math.round(pm2_5) : "N/A"} µg/m³</p>
                </div>

                <div>
                  <p style={{ fontWeight: "bold" }}>CO</p>
                  <p>{co} µg/m³</p>
                </div>
                <div>
                  <p style={{ fontWeight: "bold" }}>PM10</p>
                  <p>{pm10 ? Math.round(pm10) : "N/A"} µg/m³</p>
                </div>
                <div>
                  <p style={{ fontWeight: "bold" }}>NO₂</p>
                  <p>{no2} µg/m³</p>
                </div>
                <div>
                  <p style={{ fontWeight: "bold" }}>O₃</p>
                  <p>{o3} µg/m³</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#374151",
            color: "white",
            padding: "1rem",
            borderRadius: "0.5rem",
            marginTop: "11px",
            width: "385px",
          }}
        >
          <div style={{ fontSize: "22px", }}>
            <p>Sunrise And Sunset</p>
            <div style={{ display: "flex", justifyContent: "space-between" ,padding:'10px'}}>
              <div>
                <WbSunnyIcon style={{ fontSize: "40px",marginLeft:'30px' }} />
                <p style={{ fontSize: "25px",marginLeft:'20px' }} >{sys?.sunrise
  ? new Date(sys.sunrise * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  : "--"}
</p>
              </div>
              <div>
                <NightsStayIcon style={{ fontSize: "40px",marginRight:'35px' }} />
                <p style={{ fontSize: "25px",marginRight:'50px' }} >{sys?.sunset
  ? new Date(sys.sunset * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  : "--"}
</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "4px",
          marginTop: "10px",
        }}
      >
        {highlights.map((highlight, index) => (
          <HighlightBox
            key={index}
            title={highlight.title}
            value={highlight.value}
            Icon={highlight.Icon}
          />
        ))}
      </div>
    </div>
  );
};

export default TodayHighlights;