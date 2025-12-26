import React, { useState,useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch('https://api.github.com/users/Shahil-147')
    //     .then(Response => Response.json())
    //     .then(data => {
    //         console.log(data);
    //         setData(data)
    //     })
    // }, [])

  return (
    <div className=' text-center bg-gray-500 text-white m-4 p-4 text-3xl'>Github followers: {data.followers}
    <img src={data.avatar_url} alt="Git picture" width={300} />    </div>
  )
}

export default Github


export const githubInfoloader = async () => {
    const Response = await fetch('https://api.github.com/users/Shahil-147')
    return Response.json()
}