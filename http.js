require("dotenv").config()

const http = require("http")
const fs = require("fs")
const path = require("path")

const server = http.createServer(async(req,res) =>{
 if (req.url === "/" && req.method === "GET")
{
  const file = path.join(__dirname,"index.html")
fs.readFile(file,(err,data) =>{
 if (err){
 res.writeHead(500),
res.end("Something Went Wrong")
}

else {
 res.writeHead(200,{
"Content-Type" : "text/html"})
res.end(data)
}
})
}

else if(req.url === "/ask" && req.method === "POST")
{
let body = ""
req.on("data",(chunk) =>{
 body += chunk
 })
req.on("end", async ()=>{
try{
 const data = JSON.parse(body)
const message = data.message;


   const response = await fetch(
"https://api.groq.com/openai/v1/chat/completions",
{

 method : "POST",
 headers : {
"Content-Type" : "application/json",
"Authorization" : `Bearer ${process.env.GROQ_API_KEY}`
},
body : JSON.stringify({
 model: "openai/gpt-oss-120b",
 messages : [{role : "system",
content : "Your Name Is Dragon"},
{role : "system",
content : "You was built by a project Havoc. The founder of Havoc is Kabir Khandare"},
{ role : "user",
content : message}]
})
}
);

if (!response.ok) {
    const error = await response.text();
    console.log("Groq status:", response.status);
    console.log("Groq error:", error);
    throw new Error("Groq API request failed");
}

const result = await response.json()
const reply = result.choices[0].message.content;
 
res.writeHead(200, { "Content-Type": "text/plain" });
res.end(reply);
}

catch(err){

console.log(err)
res.writeHead(500);
console.log("Oop's something went wrooong!")
res.end("Something went wrong!");
}
});
}   // closes the /ask route

}); // closes http.createServer()
module.exports = server;
