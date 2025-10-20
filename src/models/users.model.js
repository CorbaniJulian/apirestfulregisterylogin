import pool from "../../config/conexion.js"

export const register = async (values) => {
    const sql = `INSERT INTO users SET ?`
  
    try{ 
      const conection = await pool.getConnection(); 
      const [rows] = await conection.query(sql, [values]);
      conection.release(); 
      return rows
      
  
    }catch(error){ 
      return error
    }
}
