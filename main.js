const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

function gcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

app.get('/app/mashhurbeksaidov1199_gmail_com', (req, res) => {
    const { x, y } = req.query;

    const regex = /^\{(\d+)\}$/;

    const xMatch = String(x).match(regex);
    const yMatch = String(y).match(regex);

    if (!xMatch || !yMatch) {
        return res.type('text/plain').send('NaN');
    }

    const xNum = Number(xMatch[1]);
    const yNum = Number(yMatch[1]);

    const lcm = (xNum * yNum) / gcd(xNum, yNum);

    res.type('text/plain').send(String(lcm));
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
