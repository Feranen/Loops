let word = "Zlota polska jesien";
for (i = 0; i < word.length; i++) {
    console.log(word[i]);
}

console.log("With do-while");

let a = 0;
do {
    console.log(word[a]);
    a++;
} while (a < word.length);
