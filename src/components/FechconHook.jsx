
import { useEffect } from 'react';
import { useFetch } from '../hooks/useFetch';

export const FechconHook = () => {

  const url = 'https://jsonplaceholder.typicode.com/users';
  const { data, isloading, error,fetchData } = useFetch();

  //const  body = {
   // title: 'foo',
   // body: 'bar',
   // userId: 1,
  //}
//8:10
  useEffect(() => {
      fetchData(url, 'GET')
  }, [])
  

  return (

    <>
      <hr />
      <h1 className='text-center'>FechconHook</h1>
      <h2>Lista de Usuario</h2>
      <hr />

        {isloading ? <h3 className='text-center'>Cargando...</h3>
        : error ? <h4 className='text-center'>Error: {error}</h4>
        :<table className="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Website</th>
                
              </tr>
            </thead>
            <tbody>
              {
                data.map(user => {
                  return (
                    <tr key={user.id}>
                      <th scope="row">{user.id}</th>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.website}</td>
                    </tr>
                  )
                 
                })
              }

            </tbody>
          </table>
      }





    </>
  )
}
