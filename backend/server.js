require("dotenv").config()


const app=require("./src/app")
const connectDB=require("./src/config/db");

const PORT=process.env.PORT || 4000; // if port number is not available then use 4000 as port number

async function startServer(){
    await connectDB();

    app.listen(PORT,()=>{
        console.log(`server is running:${PORT}`);
    })
}
startServer();