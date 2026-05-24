import { useEffect } from "react";
import { useState } from "react";

// customs hook to fetch a data from a provided URL inside a container called baseURL in app.jsx
export const useFetch = (url) => {
  // state to store the fetched data from the database
  const [data, setData] = useState(null);
  // loading state
  const [loading, setLoding] = useState(true);
  // Error state
  const [error, setError] = useState(null);
  // useEffect hook to perform side effects (data fetching in this case)

  useEffect(() => {
    const getData = async () => {
      //async function to fetch data
      const response = await fetch(url); // fetch data from the provided baseUrL in App.jsx
      const jData = await response.json(); // parseb responsebJSON data and keep inside jData

      setData(jData.tasks ? jData.tasks : jData.task);
      setLoding(false);
      console.log(jData);

      //if ()
    };

    setTimeout(async () => {
      try {
        await getData();
      } catch (error) {
        console.log(error);
        setError("Oops something went wrong");
        setLoding(false);
      }
    }, 3000);
  }, []);
  return { data, setData, loading, error }; // return an object containing data to the Usefetch
};
