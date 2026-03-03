const http = require("http");

const handleAllRequest = (requestObject, responseObject) => {
    console.log("Hi, my server just received a request");

    const url = requestObject.url;
    const method = requestObject.method;

    if (method === "GET") {

        // Route 1 (HOME)
        if (url === "/") {
            responseObject.writeHead(200, { "content-type": "text/plain" });
            responseObject.end("Welcome to Mr. Quaye's Server");

        // Route 2 (ABOUT US)
        } else if (url === "/about") {
            responseObject.writeHead(200, { "content-type": "text/plain" });
            responseObject.end("About Us");

        // Route 3 (CONTACT US)
        } else if (url === "/contact") {
            responseObject.writeHead(200, { "content-type": "text/plain" });
            responseObject.end("Contact Us");

        // Route 4 (TIME)
        } else if (url === "/time") {
            responseObject.writeHead(200, { "content-type": "text/plain" });
            responseObject.end(new Date().toString());

        // Route 5 (STUDENT API)
        } else if (url === "/api/student") {
            const studentData = {
                name: "Richard",
                course: "Node.js",
                week: "1"
            };

            responseObject.writeHead(200, { "content-type": "application/json" });
            responseObject.end(JSON.stringify(studentData));

        } else {
            responseObject.writeHead(404, { "content-type": "text/plain" });
            responseObject.end("404 PAGE NOT FOUND");
        }
    }
};

const server = http.createServer(handleAllRequest)

server.listen(2000, "127.0.0.1", () =>{
    console.log("my server is listening to request on port 2000")
})