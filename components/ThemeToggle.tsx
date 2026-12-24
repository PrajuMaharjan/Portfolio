"use client"

import {useState} from "react";

export default function ThemeToggle(){
    const [themeLight,setThemeLight]=useState(true);

    return(
        <button onClick={()=>{
            const next = !themeLight;
            setThemeLight(next);
            document.documentElement.classList.toggle("dark",!next);
        }}>
            {themeLight ? "Light" : "Dark"}
        </button>
    );
}