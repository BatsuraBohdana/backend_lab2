const http = require('http');
const fs = require('fs');
const split2 = require('split2');
const through2 = require('through2');
const path = require('path'); 

const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'data.csv');

const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Content-Type': 'text/plain' });
        return res.end('Method Not Allowed. Please use GET.');
    }

    let headers = [];
    let isFirstLine = true;
    const results = [];

    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    const readStream = fs.createReadStream(FILE_PATH);

    readStream
        .on('error', (err) => {
            console.error('Помилка читання файлу:', err);
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'Internal Server Error' }));
        })
        .pipe(split2())
        .pipe(through2.obj(function (chunk, enc, callback) {
            const line = chunk.toString().trim();
            
            if (!line) return callback();

            if (isFirstLine) {
                headers = line.split(',');
                isFirstLine = false;
                return callback(); 
            }

            const values = line.split(',');
            const rowObject = {};

            headers.forEach((header, index) => {
                rowObject[header] = values[index] !== undefined ? values[index] : '';
            });

            this.push(rowObject);
            callback();
        }))
        .on('data', (data) => {
            results.push(data);
        })
        .on('end', () => {
            res.writeHead(200);
            res.end(JSON.stringify(results, null, 2));
        });
});

server.listen(PORT, () => {
    console.log(`Сервер Завдання 2 запущено на http://localhost:${PORT}`);
    console.log(`Шлях до файлу: ${FILE_PATH}`); // Виведе точний шлях, де сервер шукає файл
});