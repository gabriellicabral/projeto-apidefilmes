const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API de Filmes');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

const filmesdeanimacao = [
    {
    id: 1,
    titulo: "Robô Selvagem",
    anodelancamento: "2024",
    genero: "Animação",
    diretor: "Chris Sanders"
},
{
    id: 2,
    titulo: "O espanta tubarões",
    anodelancamento: "2004",
    genero: "Animação",
    diretor: "Bibo Bergeron," + " Vicky Jenson," + " Rob Letterman"
},
{
    id: 3,
    titulo: "UP - Altas Aventuras",
    anodelancamento: "2009",
    genero: "Animação",
    diretor: "Pete Docter," + " Bob Peterson"
},
{
    id: 4,
    titulo: "Enrolados",
    anodelancamento: "2010",
    genero: "Animação",
    diretor: "Nathan Greno," + " Byron Howard"
},
{
    id: 5,
    titulo: "A Era do Gelo",
    anodelancamento: "2002",
    genero: "Animação",
    diretor: "Chris Wedge," + " Carlos Saldanha"
}
]

app.get('/filmesdeanimacao', (req, res) => {
    res.json(filmesdeanimacao);
});

app.get('/filmesdeanimacao/:id', (req, res) => {
    const id = Number (req.params.id);
    const filmeEncontrado = filmesdeanimacao.find(filmesdeanimacao => filmesdeanimacao.id === id)
    res.json(filmeEncontrado);
});

app.post('/filmesdeanimacao', (req, res) => {
    const novoFilme = {
        id: filmesdeanimacao.length + 1,
        titulo: req.body.titulo,
        anodelancamento: req.body.anodelancamento,
        genero: req.body.genero,
        diretor: req.body.diretor,
       
    };
    filmesdeanimacao.push(novoFilme);
    res.send(novoFilme);
    res.send(`Filme ${novoFilme.titulo} adicionado com sucesso`);
});