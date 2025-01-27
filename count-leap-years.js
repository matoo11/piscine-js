function countLeapYears(date) {
    const year = date.getFullYear();
    let leapcount = 0;
        for (let i = 4; i <= year; i++) {
        if ((i % 4 === 0 && i % 100 !== 0) || i % 400 === 0) {
            leapcount++;
        }
    }
    return (leapcount-1);
}
// console.log(countLeapYears(new Date('1664-08-09')));