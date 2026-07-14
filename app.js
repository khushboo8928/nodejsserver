const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
<!DOCTYPE html>
<html>
<head>
<title>My First DevOps Project</title>
<style>
body{
    font-family:Arial;
    background:#f2f2f2;
    text-align:center;
    margin-top:100px;
}
h1{
    color:green;
}
</style>
</head>

<body>

<h1>🚀 Hello DevOps!</h1>

<h2>Welcome Khushboo!</h2>

<p>This is your first Node.js application.</p>

<p>Next we'll deploy this application using Docker, Azure DevOps and Kubernetes.</p>

</body>

</html>
`);
});

server.listen(PORT, () => {

console.log(`Server running on Port ${PORT}`);

});
