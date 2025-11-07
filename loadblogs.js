const papaparse = require("papaparse");
const fs = require("fs");
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = "blogmanagementDB";

// Read csv file and save the blogs data 
function readBlogs() {
  // CSV file is considered to be of format utf-8 

  let blogs = []
  // Papa parse being used to convert the CSV data to json format.
  // Considers each row, except first as the data fields
  const file = fs.readFileSync('./resources/blogsdata.csv', 'utf-8');
  const parsed = papaparse.parse(file, { header: true, skipEmptyLines: true });
  blogs = (parsed.data || []).map((b) => ({
    blogId: Number(b.blogId),
    blogTitle: b.blogTitle,
    description: b.description,
    userId: Number(b.userId)
  }));
  return blogs;
}

// Read csv file and save the users data 
function readUsers() {
  // CSV file is considered to be of format utf-8
  
  let users = []
  // Papa parse being used to convert the CSV data to json format.
  // Considers each row, except first as the data fields
  const file = fs.readFileSync('./resources/usersdata.csv', 'utf-8');
  const parsed = papaparse.parse(file, { header: true, skipEmptyLines: true });
  users = (parsed.data || []).map((u) => ({
    userId: Number(u.userId),
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    gender: u.gender,
    userRatings: Number(u.userRatings),
    domain: u.domain,
    about: u.about
  }));
  return users;
}

const blogs = readBlogs();

const users = readUsers();

const blogsWithUser = blogs.map(blog => {
  return {
     _id : blog.blogId,
    blogTitle: blog.blogTitle,
    description: blog.description,
    user:Object.assign({},...users.filter(user => user.userId === blog.userId))    
  }
})

async function insertBlogsData() {
  // Use connect method to connect to the server
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection('blogs');
  
  // Insert all the records at once using insertMany.
  // The schema for blogs will be considered same as the JSON structure.
  // If specific schema to be followed then formulat the structure explicitly
  // Clear existing data to avoid duplicate key errors when rerunning loader
  await collection.deleteMany({});
  const insertResult = await collection.insertMany(blogsWithUser);

  // the following code examples can be pasted here...
  
  await client.close();
  return 'done.';
};


module.exports = insertBlogsData
 