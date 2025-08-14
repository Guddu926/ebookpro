import express from "express";
const app = express();

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

// Routes 
import WapRouter from "./wap/wap.routes"
import DemoRouter from "./demo/demo.routes"
import PaymentRouter from "./payment/payment.routes"
import CartRouter from "./cart/cart.routes"


app.listen(8080, ()=>{
    console.log("Server is running on port 8080");
})


app.use("/cart", CartRouter);
app.use("/payment", PaymentRouter);
app.use("/demo", DemoRouter);
app.use("/wap", WapRouter);