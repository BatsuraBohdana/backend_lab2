const { Transform } = require('stream');

class HighlightStream extends Transform {
    constructor(keywordColors) {
        super();
        this.keywordColors = keywordColors;
        this.numberColor = '\x1b[33m'; 
        this.resetColor = '\x1b[0m';
    }

    _transform(chunk, encoding, callback) {
        let text = chunk.toString();

        text = text.replace(/\b(\d+(\.\d+)?)\b/g, `${this.numberColor}$1${this.resetColor}`);

        for (const [keyword, color] of Object.entries(this.keywordColors)) {
            const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
            text = text.replace(regex, `${color}$1${this.resetColor}`);
        }

        this.push(text);
        callback();
    }
}

const colorsConfig = {
    'error': '\x1b[31m',  
    'success': '\x1b[32m', 
    'info': '\x1b[34m'    
};

console.log('--- Завдання 3: ---');
console.log('Введіть текст (спробуйте написати числа або слова error, success, info):');
console.log('(для виходу натисніть Command + C)');

const highlightStream = new HighlightStream(colorsConfig);
process.stdin.pipe(highlightStream).pipe(process.stdout);