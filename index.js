//mongoose load from library
const mongoose = require('mongoose');

//let's connect the mongoDB 
mongoose.connect("mongodb://localhost:27017/testdb")
.then(async ()=> {
    const Persons = mongoose.model("person", { name:String, age:Number, city:String }, "Members");
    
    await Persons.create({name:"Manoj", age:22, city:"Coimbatore"});
    await Persons.create({name:"Priya", age:25, city:"Chennai"});
    await Persons.create({name:"Karthick", age:19, city:"Coimbatore"}); 
    await Persons.create({name:"Divya", age:28, city:"Bangalore"});
    await Persons.create({name:"Sneha", age:21, city:"Chennai"});
    await Persons.create({name:"Raghul", age:18, city:"Coimbatore"});
    console.log("Six persons Added!");
    
    const allpeople = await Persons.find();
    console.log("All People:", allpeople);

    const allpeoples = await Persons.find({ city:"Coimbatore" });
    console.log("People in Coimbatore:", allpeoples);

    const People = await Persons.find({ age: { $gte: 21 } });
    console.log("Age >= 21:", People);

    const sort= await Persons.find().sort({ age: 1 });
    console.log("Sorted in ascending order:", sort);

    await Persons.updateOne({ name:"Karthick" }, { city:"Bangalore" }); 
    console.log("Updated Karthick's city successfully");

    await Persons.updateOne({ name:"Divya" }, { age:23 });
    console.log("Updated Divya's age successfully");

    await Persons.deleteOne({ age: { $lt:20 } });
    console.log("Deleted person with age < 20 successfully");

    const peoples = await Persons.find();
    console.log("Final list after updation and deletion:", peoples);

    await mongoose.disconnect();
})
.catch(err => console.error(err));