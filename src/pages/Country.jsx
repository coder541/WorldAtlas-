import React from 'react'
import {useState, useEffect, useTransition } from 'react'
import { getCountryData } from '../api/postApi';
import CountryCard from '../components/Layout/CountryCard';
import SearchFilter from '../components/UI/SearchFilter';
function Country() {

const [isPending, startTransition] = useTransition();
const [countries , setcountries] = useState([]);

const [search, setSearch] = useState("");
const [filter, setFilter] = useState("all");

 useEffect( ()=>{
  //we directly call the api through this
  startTransition(async ()=>{
  const res = await getCountryData();
  console.log(res)
  setcountries(res.data)
  })
 }, []);


  if (isPending) {
  return <h1>Loading...</h1>
 }

   const searchCountry = (country)=>{
    if(search){
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }return country;
   }
  //  console.log(search, filter)
  
  const filterRegion = (country)=>{
    if(filter ==="all")return country
    return country.region === filter
  }
   

  const filterCountries = countries.filter((country)=> searchCountry(country) && filterRegion(country))
   
   
  return <>
  <section className='country-section'>

   <SearchFilter 
     search= {search}
     setSearch= {setSearch}
     filter= {filter} 
     setFilter= {setFilter}
     countries = {countries}
     setcountries = {setcountries}
   />

    <ul className='grid grid-four-cols'>
     { filterCountries.map((curCountry, index)=>{
        return <CountryCard country ={curCountry} key={index}/>
      })}
    </ul>
  </section>
  </>
}

export default Country