// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.js";
async function getUserData(id) {
  const dbs = {
    'db1': db1,
    'db2': db2,
    'db3': db3,
  };

let start = Date.now(); //starting time 

//x is a promise that reoslves to an array full of resolved values
let x = Promise.all([central(id),dbs[await central(id)](id), vault(id)]) .then(
  (value)=> //value is the arrray
    value
).catch((...error)=> {

  console.log(error)


}).then(

  //when it resolves and returns an array, use that array to create a new object 
  (arr)=>
    {
      return {id:id, ...arr[1],...arr[2]}
    }
)

console.log(Date.now()-start)

return x 
    
}

console.log(await getUserData(1))







// console.log(await db1(3))
// console.log(await vault(3));













