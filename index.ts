// CONSTRUCTORS
console.log("==CONSTRUCTORS==");
// regex literal
const pattern = /hello/;

// regex constructor
const constructor = new RegExp("hello");

console.log("initialization", pattern, constructor);

// MATCHING
console.log("==MATCHING==");
const catPattern = /cat/;

// test()
console.log(catPattern.test("I have a cat")); // true
console.log(catPattern.test("I have a dog")); // false

// match()
console.log("I have a cat".match(catPattern)); // [ "cat", index: 9, input: "I have a cat", groups: undefined ]
console.log("I have a dog".match(catPattern)); // null

console.log("==CHARACTER CLASSES==");
// CHARACTER CLASSES
// these match characters
// /\d/ any digit (0-9)
// /\w/ any "word" character (letters, digits, underscore)
// /\s/ any whitespace (space, tab, newline)
// /./  any character except newline

// Uppercase = opposite
// /\D/ any NON-digit
// /\W/ any NON-word character
// /\S/ any NON-whitespace

console.log(/\d/.test('abc123')); // true -> this does contain at least one digit in 0-9
console.log(/\D/.test('abc123')); // true -> this does contain at least one non-digits
console.log(/\d/.test('abc')); // false -> this does not contain digits
console.log(/\D/.test('123')); // false -> this does not contain non-digits

console.log("==ANCHORS==");
// ANCHORS
// These match positions, not characters:
// /^hello/ must START with "hello"
// /world$/ must END with "world"
// /^exact$/ must be EXACTLY "exact" (nothing before or after)

console.log(/^cat/.test('cat food')); // true
console.log(/^cat/.test('my cat')); // false (doesn't start with cat)
console.log(/cat$/.test('my cat')); // true

console.log(/^\d/.test('abc123')); // false (doesn't start with a digit)
console.log(/^\d$/.test('abc123')); // false (is not exactly non-digit)
console.log(/^\d$/.test('1')); // true
console.log(/^\d$/.test('11')); // false can only evaluate a single digit 0-9
console.log(/^123$/.test('123')); //true

// QUANTIFIERS
console.log("==QUANTIFIERS==");
// Match the number of times a character should be seen
// /a*/      zero or more a's
// /a+/      one or more a's
// /a?/      zero or one a (optional)
// /a{3}/    exactly 3 a's
// /a{2,4}/  between 2 and 4 a's
// /a{2,}/   2 or more a's

console.log(/\d+/.test('abc123')); // true
console.log(/\d{2,4}/.test('abc123')); // true
console.log(/\d{4,}/.test('abc123')); // false
console.log(/go+d/.test('god'));    // true
console.log(/go+d/.test('good'));   // true
console.log(/go+d/.test('goood'));  // true
console.log(/go+d/.test('gd'));     // false (need at least one 'o')

// CHARACTER_SETS
console.log("==CHARACTER_SETS==");
// /[aeiou]/     any vowel
// /[a-z]/       any lowercase letter
// /[A-Z]/       any uppercase letter
// /[0-9]/       any digit (same as \d)
// /[a-zA-Z0-9]/ any alphanumeric
// /[^aeiou]/    any character EXCEPT vowels (^ inside [] means "not")

console.log(/gr[ae]y/.test('gray'));   // true
console.log(/gr[ae]y/.test('grey'));   // true
console.log(/gr[ae]y/.test('griy'));   // false -> i is not inclusive of "ae"

// GROUPS_AND_ALTERNATION
console.log("==GROUPS_AND_ALTERNATION==");
// /(cat|dog)/ matches "cat" OR "dog"
// /(ab)+/     one or more occurrences of "ab"

/I have a (cat|dog)/.test('I have a cat');  // true
/I have a (cat|dog)/.test('I have a dog');  // true

// Capturing groups - extract matched portions
const match = 'hello world and friends'.match(/(\w+) (\w+)/);
console.log(match) // [ "hello world", "hello", "world", index: 0, input: "hello world and friends", groups: undefined]
console.log(match && match[0]) // 'hello world' (full match)
console.log(match && match[1]) // 'hello' (first group)
console.log(match && match[2]) // 'world' (second group)

// FLAGS
// Modifiers that change how the pattern works
console.log("==FLAGS==");
// /cat/i case-insensitive
// /cat/g global (find ALL matches, not just first)
// /cat/m multiline (^ and $ match line starts/ends)

console.log(/cat/i.test('CAT'));  // true

// Without 'g', match() returns first match with details
console.log('cat cat cat'.match(/cat/));   // ['cat']

// With 'g', returns all matches
console.log('cat cat cat'.match(/cat/g));  // ['cat', 'cat', 'cat']

// PRACTICAL_EXAMPLES
console.log("==PRACTICAL_EXAMPLES==");
// Email (simplified)
const email = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
email.test('justin@equalsons.com');  // true

// Phone number (US, various formats)
const phone = /^\d{3}[-.]?\d{3}[-.]?\d{4}$/;
phone.test('804-555-1234');  // true
phone.test('8045551234');    // true

// Extract all numbers from a string
'I have 3 cats and 2 dogs'.match(/\d+/g);  // ['3', '2']

// Replace with regex
'hello world'.replace(/world/, 'TypeScript');  // 'hello TypeScript'

// Split on multiple delimiters
'one,two;three four'.split(/[,; ]/);  // ['one', 'two', 'three', 'four']