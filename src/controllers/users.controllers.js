export const register = async(req, res)=>{
    console.log(req.body);
    const rows = await model.register(req.body)
    res.send("usuario registradoooo")
}

