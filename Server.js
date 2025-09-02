const express = require("express")
const mongoose = require("mongoose")  // to link MongoDB
const app = express()
const PORT = 3333;

mongoose.connect("mongodb+srv://Vishrutha:Vishrutha@cluster0.mdun6fi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((error)=>{
    console.log(error)
})

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required: true
    }
})

const Expense = mongoose.model("Expense",expenseSchema);


app.get("/",(req,res)=>{
    res.send("Hello World");
});

app.delete("/delete",async(req,res)=>{
    try{
        const {id} = req.body;
        await Expense.findByIdAndDelete(id);
        res.json ({message:"Expense deleted successfully"});
    }catch(error){
        res.json({message:"Error deleting expense",error:error})
    }
})

app.listen(PORT ,()=>{
    console.log(`Server is running on port ${PORT}`)
});

app.post("/post",async (req,res)=>{
    try {
        const {title,amount} = req.body;
        const NewExpense = new Expense({
            title,
            amount
        })
        await NewExpense.save();
        res.json({message : "Expense created succesfully",express: NewExpense});
    } catch (error) {
        res.send({message: "Error creating expense",error: error.message});
        
    }
}) 