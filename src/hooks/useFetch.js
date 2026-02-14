import { useState } from 'react';

export const useFetch = () => {

  const [state, setState] = useState({
    data: null,
    isloading: true,
    error: null
  })

  const { data, isloading, error } = state;

  const fetchData = async (url, method, bodyData = null) => {
    if (!url) return
    try {

      const options = {
        method: method,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
        body: method == 'GET' || method == 'DELETE' ? null : JSON.stringify(bodyData)
      }
      //minuto05:27

      const resp = await fetch(url,options);
      const data = await resp.json();
      console.log(data)
      setState({
        data,
        isloading: false,
        error: null
      })
    }
    catch (error) {
      setState({
        data: null,
        isloading: false,
        error: error.message
      })

    }
  }


  return {
    data,
    isloading,
    error,
    fetchData
  }
}
