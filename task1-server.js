const http = require('http');

const server = http.createServer((req, res) => {
    const baseURL = `http://${req.headers.host}`;
    const parsedUrl = new URL(req.url, baseURL);
    
    const nameValue = parsedUrl.searchParams.get('name');

    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    if (nameValue) {
        res.end(`Hello ${nameValue}`);
    } else {
        res.end("You should provide name parameter");
    }
});

const PORT = 8080;
server.listen(PORT, () => {
    console.log( "Сервер успішно запузено!");
    console.log(`Тест без параметра: http://localhost:${PORT}`);
    console.log(`Тест із параметром: http://localhost:${PORT}/?name=Bohdana`);

    console.log(' ')
});