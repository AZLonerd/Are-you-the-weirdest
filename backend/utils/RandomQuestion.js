module.exports = function getRandomExcept(min, max, exclude) {
    if (max - min < 1) {
        throw new Error("Range too small to exclude a number.");
    }

    const range = [];

    for (let i = min; i <= max; i++) {
        if (i !== exclude) {
            range.push(i);
        }
    }

    const index = Math.floor(Math.random() * range.length);
    return range[index];
}
