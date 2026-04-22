import db from '../config/db.js'

// get all products api
export const GetAllProducts=(req,res)=>{
      const sql = "SELECT * FROM products"

  db.query(sql, (err, result) => {
    if (err) {
      res.json({
        status: false,
        message: "unable to fetch data"
      });
    } else {
      res.json({
        status: true,
        products: result,
      });
    }
  })

}
// product detail api

export const GetProductDetail=(req,res)=>{
     const prodid = req.params.id;
  const sql = "SELECT * FROM products WHERE id=?";
  db.query(sql,[prodid],(err,result)=>{

if (err) {
      res.json({
        status: false,
        message: "unable to fetch data"
      });
    } else {
      res.json({
        status: true,
        products: result[0],
      });
    }
  })
}

