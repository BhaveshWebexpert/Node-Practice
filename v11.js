const http = require('http');

const userData = [
    {
        name:'Bhavesh',
        email:'bhavesh@mail.com',
        age:20
    },
    {
        name:'dharmesh',
        email:'dharmesh@mail.com',
        age:21
    },
    {
        name:'arpit',
        email:'arpit@mail.com',
        age:22
    },
];

http.createServer((req,res)=>{
    res.setHeader("Content-Type","application/json");
    res.write(JSON.stringify(userData));
    res.end();
}).listen(2000);