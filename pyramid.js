function pyramid(str, num) {
    let final = ''
    for (let i = 1; i <= num; i++) {
      for (let j = i; j < num; j++) {
        final += ' '.repeat(str.length)
      }
      for (let k = 1; k < i * 2; k++) {
        final += str
      }
      final += '\n'
    }
    return final.slice(0, -1)
  }