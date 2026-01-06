const express = require('express');
const app = express();

const mallar = [
    { id: 1, ad: "T-shirt", qiymet: 80, say: 50 },
    { id: 2, ad: "Cins", qiymet: 150, say: 30 },
    { id: 3, ad: "Hoodie", qiymet: 85, say: 20 },
    { id: 4, ad: "Jaket", qiymet: 80, say: 10 },
    { id: 5, ad: "Köynək", qiymet: 60, say: 20 },
    { id: 6, ad: "Şalvar", qiymet: 105, say: 40 },
    { id: 7, ad: "Don", qiymet: 80, say: 80 },
    { id: 8, ad: "Şort", qiymet: 65, say: 60 },
    { id: 9, ad: "Corab", qiymet: 5, say: 1000 },
    { id: 10, ad: "Papaq", qiymet: 10, say: 30 }
];

app.get('/products', (req, res) => {
    let { count, offset } = req.query;
    if (count && offset) {
        return res.json(mallar.slice(Number(offset), Number(offset) + Number(count)));
    }
    res.json(mallar);
});

//id ucundu
app.get('/products/:id', (req, res) => {
    const mal = mallar.find(m => m.id === parseInt(req.params.id));
    mal ? res.json(mal) : res.status(404).send("Tapilmadi");
});

app.listen(3000, () => console.log("Serverisleyir"));