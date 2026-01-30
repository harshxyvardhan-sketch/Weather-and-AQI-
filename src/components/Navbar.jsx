import React, { useState } from "react";
import TextField from "@mui/material/TextField";// MUI is a website for Icon imports
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import FilterDramaTwoToneIcon from '@mui/icons-material/FilterDramaTwoTone';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';

const Navbar = ({ onSearch }) => {
  const [searchCity, setSearchCity] = useState("");

  const handleSearchClick = () => {
    if (searchCity.trim()) {
      onSearch(searchCity);
    }
  };

  return (
    <nav
      style={{
        // justifyContent: "space-between", //Distribute the spaces equally to all the elements present in the navbar
        display: "flex", 
        alignItems: "center",
        marginTop: "10px",
        padding: "10px",
        paddingLeft: '30px',
        paddingRight: '30px',
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
        <FilterDramaTwoToneIcon />
        <p style={{ fontWeight: "bold", fontSize: "20px" }}>Weather And AQI</p>
      </div>
      <div style={{ display: "flex",  alignItems: "center", gap: "4px" , paddingLeft: '330px'}}>
        <TextField
          variant="outlined"
          placeholder="Search city's AQI and Temperature "// Search box visible text 
          size="small"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)} // oncharge calls state "setter" which update the value of searchCity if removed caused error
          onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()} // When enter key is pressed search function is called
          style={{
            backgroundColor: "white",
            borderRadius: "2rem",
            width: "22rem",
            
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"> {/*The visible text in the search box will be from the left side */}
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          onClick={handleSearchClick}
          style={{ borderRadius: "10px" ,backgroundColor: '#4B5550' , }}
        >
          Search
        </Button>

      </div>
      {/* <div style={{ marginTop: "1rem",
                  fontSize: "16px",
                  fontWeight: "700",
                  backgroundColor: 'red',
                  height: "35px",
                  width: "150px",
                  color:'white',
                  gap:'2px',
                  borderRadius: "6px",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",}}>
        <GpsFixedIcon />
        <p style={{
                  fontSize:
                  '14px'
                }}>Current Location</p>
      </div> */}
    </nav>
  );
};

export default Navbar;