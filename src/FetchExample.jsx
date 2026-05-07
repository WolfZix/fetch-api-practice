import { useEffect, useState } from 'react'
import Axios from "axios"
import './App.css';

const URL = 'https://catfact.ninja/fact';

function FetchExample() {

    //=====================BASICS + OLD WAY==========================//
    // const [catFact, setCatFact] = useState("")

    // const fetchCatFact = () => {
    //     Axios.get("https://catfact.ninja/fact").then((res) => {
    //         setCatFact(res.data.fact)
    //     })
    // }

    // useEffect(() => {
    //     fetchCatFact()
    // }, [])

    // return (
    //     <div className='App'>
    //         <button onClick={fetchCatFact}>Generate Cat Fact</button>
    //         <p>{catFact}</p>
    //     </div>
    // )

    //============================NEW WAY===================================//
    // const [name, setName] = useState("")
    // const [predictedAge, setPredictedAge] = useState(null)

    // const fetchData = () => {
    //     Axios.get(`https://api.agify.io/?name=${name}`).then((res) => {
    //         setPredictedAge(res.data)
    //     });
    // }

    // return (
    //     <div className='App'>
    //         <input placeholder='Ex. Pedro...' onChange={() => { setName(event.target.value) }} />
    //         <button onClick={fetchData}>Predict Age</button>

    //         <h1>Predicted Age: {predictedAge?.age}</h1>
    //         <h1>Predicted Name: {predictedAge?.name}</h1>
    //         <h1>Predicted Count: {predictedAge?.count}</h1>
    //     </div>
    // )

    //================EXCERSISE============================//
    // 1. Stwórz aplikacje która bierze dane z 3 różnych API
    // 2. Zmiana API ma być wywoływana przez kliknięcie w przycisk
    // 3. Wyświetl dane z API na stronie

    const [generatedExcuse, setGeneratedExcuse] = useState("")

    const fetchExcuse = (excuse) => {
        Axios.get(`https://excuser-three.vercel.app/v1/excuse/${excuse}/`).then(
            (res) => {
                setGeneratedExcuse(res.data[0].excuse)
            });
    };

    return (
        <div className='App'>
            <h1>Generate An Excuse</h1>
            <button onClick={() => fetchExcuse("party")}>Party</button>
            <button onClick={() => fetchExcuse("family")}>Family</button>
            <button onClick={() => fetchExcuse("office")}>Office</button>

            <p>{generatedExcuse}</p>
        </div>
    )
}

export default FetchExample;