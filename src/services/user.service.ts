//import exp from "constants"

import getConnection from "../config/database";

const handleCreateUser = async(
    fullName:string,
    email:string,
    address:string
)=>{
    //insert into database
    const connection = await getConnection();
   

    try {
        // const [results, fields] = await connection.execute(
        //     'SELECT * FROM `table` WHERE `name` = ? AND `age` > ?',
        //     ['Rick C-137', 53]
        // );
        const sql = 'INSERT INTO `users`(`name`,`email`, `address`) VALUES (?,?,?)';
        const values = [fullName,email,address];

        const [result, fields] = await connection.execute(sql, values);
    } catch (err) {
        console.log(err);
        return [];
    }
  
}
const getAllUsers=async()=>{
    const connection = await getConnection();
    // A simple SELECT query
    try {
        const [results, fields] = await connection.query(
            'SELECT * FROM `users`'
        );
        return results;
    } catch (err) {
        console.log(err);
        return [];
    }
  
}
export {handleCreateUser,getAllUsers}