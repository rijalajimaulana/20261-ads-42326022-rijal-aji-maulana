import React from 'react'
"use client";
import { useEffect } from "react";

export default function Tugas1a() {
  useEffect(() => {
    const panjang = 10;
    const lebar = 5;
    
    const luas = panjang * lebar;
    const keliling = 2 * (panjang + lebar);
    
    console.log(`Persegi panjang dengan panjang sisi ${panjang} dan ${lebar} memiliki luas ${luas} dan keliling ${keliling}.`);
  }, []);

  return 
  <div>
    <p>luas keliling dan persegi</p>
  </div>;
}