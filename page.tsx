import React from 'react'
"use client";
import { useEffect } from "react";

export default function Tugas1b() {
  useEffect(() => {
    const angka = 7;
    let jenis = "";
    
    if (angka % 2 === 0) {
      jenis = "genap";
    } else {
      jenis = "ganjil";
    }
    
    console.log(`Angka ${angka} merupakan bilangan ${jenis}.`);
  }, []);

  return <div>
    
  </div>;
}

