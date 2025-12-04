const { ERROR_TYPES, sendError } = require('../utils/errors');

//данные 
let paintings = [
   { id: 1, title: "Девочка с персиками", artist: "Валентин Серов", year: 1887 },
    { id: 2, title: "Черный квадрат", artist: "Казимир Малевич", year: 1915 },
    { id: 3, title: "Бурлаки на Волге", artist: "Илья Репин", year: 1873 },
    { id: 4, title: "Звездная ночь", artist: "Винсент ван Гог", year: 1889 },
    { id: 5, title: "Мона Лиза", artist: "Леонардо да Винчи", year: 1503 },
    { id: 6, title: "Сотворение Адама", artist: "Микеланджело Буонарроти", year: 1511},
    { id: 7, title: "Демон сидящий", artist: "Михаил Врубель", year: 1906 }
];

const artistInfo = (req, res) => {
    const allArtists = paintings.map(p => p.artist);

    res.json({ artists: allArtists });
};

module.exports = { artistInfo };