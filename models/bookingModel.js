const { MongoClient, ObjectId } = require("mongodb");
let url = process.env.MONGO_URL;
let getCollection=()=>
{
    let client=new MongoClient(url);
    client.connect();
    let db=client.db("Project1");
    let coll=db.collection("events");
    return {client,coll};
}

let addBooking=(obj,res)=>
{
    let {client,coll}=getCollection();
    coll.insertOne(obj)

    .then((result)=>res.send(result))
   .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
}
let showAllBookings=(res)=>
{
    let {client,coll}=getCollection();
    coll.find().toArray()
     .then((result)=>res.send(result))
   .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());

}

let updateBooking=(id,data,res)=>
{
    let {client,coll}=getCollection();
    coll.updateOne({_id:new ObjectId(id)} , {$set:data})
    .then((result)=>res.send(result))
   .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
    
}

let deleteBooking=(id,res)=>
{
    let {client,coll}=getCollection();
    coll.deleteOne({_id:new ObjectId(id)})
    .then((result)=>res.send(result))
   .catch((err)=>res.status(500).send(err))
    .finally(()=>client.close());
    
}


module.exports = { addBooking,showAllBookings,updateBooking,deleteBooking}; 