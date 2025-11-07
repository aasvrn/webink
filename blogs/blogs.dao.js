const { MongoClient } = require('mongodb');
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = "blogmanagementDB";

const saveBlog = async function (blog, done) {

    try {
        // establish connection with mongo
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection('blogs');

        // insert blog document to blogs collection of blogmanagementDB database
        const insertResult = await collection.insertOne(blog);

        // store the insert command result in insertResult
        if (!insertResult || !insertResult.acknowledged) {
            console.log("Error in saving blog, ERROR::");
            // EXITING
            return done("Failed to save blog due to data errors..!");
        }

        // EXITING with results
        return done(null, blog);
    } catch (e) {
        console.log("Error in saving blog, ERROR::", e);
        return done("Failed to save blog due to data errors..!");
    } finally {
        try { await client.close(); } catch (_) {}
    }

}

const findBlogs = async function (done) {
    try {
        // establish connection with mongo
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection('blogs');

        // fetch all blogs from blogs collection of blogmanagementDB database
        const findResult = await collection.find({}).toArray();
        
        // store the find command result in findResult
        if (!findResult) {
            console.log("Error in fetching blogs");
            // EXITING
            return done("Failed to fetch blogs due to data errors..!");
        }

        // EXITING with results
        return done(null, findResult);
    } catch (e) {
        console.log("Error in fetching blogs", e);
        return done("Failed to fetch blogs due to data errors..!");
    } finally {
        try { await client.close(); } catch (_) {}
    }
}


module.exports = {
    saveBlog,
    findBlogs,
}