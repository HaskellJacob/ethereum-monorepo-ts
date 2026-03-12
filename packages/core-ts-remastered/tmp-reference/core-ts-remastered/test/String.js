var MyString = function MyString(myString) {
  'use strict';
  this.asArray = []; //not native to an actual String in JavaScript, but amazingly helpful.
  this.length = 0;
  //define object methods
  this.charAt = function charAt(index) {
    index = index || 0;
    return this.asArray[index];
  };
  this.charCodeAt = function charCodeAt(index) {
    /*
     * I cannot think of a quick way to implement this, so its definition is here as a placeholder
     * It should return the VALUE from giant lookup table, preferably an object because internally they're
     * hashtables (effectively) and a lookup through 65,536 elements would need to be fast;
     * Unless someone has a better method (and I'm sure they do...)
     */
    //Uncomment the lines below to cheat.
    //var newString = this.substr(index, 1);
    //return newString.charCodeAt(0);
  };
  this.concat = function concat() {
    var i = 0,
      value = '';
    for (i = 0; i < arguments.length; i += 1) {
      //technically not cheating, because string concatenation is not a method or a property of the String object.
      value += arguments[i];
    }
    return this.toString() + value;
  };
  this.initAsArray = function initAsArray(myString) {
    var character = 0;
    /*
     * while myString.length technically uses the length property of the String object,
     * this is the only reliable way to convert myString to an array (that I know of)
     * withot using myString.split(), which would be using a method of the String object.
     */
    for (character = 0; character < myString.length; character += 1) {
      this.asArray.push(myString[character]);
      this.length += 1;
    }
  };
  this.initWithForIn = function initWithForIn(myString) {
    var character;
    for (character in myString) {
      //http://javascript.crockford.com/code.html#for%20statement
      if (myString.hasOwnProperty(character)) { //eliminate any non-native properties
        this.asArray.push(character);
        this.length += 1;
      }
    }
    /*
     * The only problem with intializing with for (x in y)
     * is that the resulting array does not contain characters
     * from y, or unicode character values.
     * Calling "new MyString('some text')" will result in
     * the following array:
     *     [
     *     "0",
     *     "1",
     *     "2",
     *     "3",
     *     "4",
     *     "5",
     *     "6",
     *     "7",
     *     "8"
     *     ]
     */
  };
  this.constructor = function constructor(myString) {
    //this.initWithForIn(myString);
    this.initAsArray(myString);
  };
  this.fromCharCode = function fromCharCode(charCode) {
    /*
     * I cannot think of a quick way to implement this, so its definition is here as a placeholder
     * It should return the KEY from giant lookup table, preferably an object because internally they're
     * hashtables (effectively) and a lookup through 65,536 elements would need to be fast;
     * Unless someone has a better method (and I'm sure they do...)
     */
    //Uncomment the lines below to cheat.
    //return String.fromCharCode(charCode);
  };
  this.indexOf = function indexOf(character) {
    //quick and dirty version
    //only supports individual characters, will not support strings
    var position = -1;
    if (typeof character !== 'undefined') {
      position = this.asArray.indexOf(character);
    }
    return position;
  };
  this.lastIndexOf = function lastIndexOf(character) {
    //quick and dirty version
    //only supports individual characters, will not support strings
    var position = -1;
    if (typeof character !== 'undefined') {
      position = this.asArray.lastIndexOf(character);
    }
    return position;
  };
  this.match = function match(regex) {
    //quick and dirty version
    //will not return multiple matches, only the first
    if (!(regex instanceof RegExp)) {
      regex = new RegExp(regex);
    }
    return regex.exec(this.toString());
  };
  this.replace = function replace(regex, replaceWith) {
    //I cannot think of a quick way to implement this, so its definition is here as a placeholder
  };
  this.search = function search(regex) {
    //I cannot think of a quick way to implement this, so its definition is here as a placeholder
  };
  this.slice = function slice(startIndex, stopIndex) {
    return this.substring(startIndex, stopIndex);
  };
  this.split = function split(delimiter) {
    //I cannot think of a quick way to implement this, so its definition is here as a placeholder
  };
  this.substr = function substr(index, length) {
    var i = 0,
      value = '';
    if (typeof length !== 'number') {
      length = this.length;
    }
    for (i = index; i < index + length; i += 1) {
      if (typeof this.asArray[i] !== 'undefined') {
        value += this.asArray[i];
      } else {
        //end of array, force exit
        i = index + length;
      }
    }
    return value;
  };
  this.substring = function substring(startIndex, stopIndex) {
    var i,
      value = '';
    if (typeof stopIndex !== 'number') {
      stopIndex = this.length;
    }
    for (i = startIndex; i < stopIndex; i += 1) {
      if (typeof this.asArray[i] !== 'undefined') {
        value += this.asArray[i];
      } else {
        //end of array, force exit
        i = stopIndex;
      }
    }
    return value;
  };
  this.toLowerCase = function toLowerCase() {
    /*
     * The logic below is sound, but requires both a working charCodeAt
     * function and a working fromCharCode function.
     * Also, this will only work for 7-bit ASCII characters, not the full
     * range of Unicode characters.
     */
    var i = 0,
      mask = 32, //fifth least-significant bit determines case of letter, 1 for upper, 0 for lower.
      character = '',
      charCode = '',
      lowercase = '';
    for (i = 0; i < this.asArray.length; i += 1) {
      character = this.asArray[i];
      charCode = character.charCodeAt(0);
      if (charCode >= 65 && charCode <= 90) {
        //uppercase are 65-90
        charCode |= mask; //set fifth bit least-significant bit to 1.
        lowercase += this.fromCharCode(charCode);
      } else {
        //not a lowercase letter
        lowercase += character;
      }
    }
    return lowercase;
  };
  this.toString = function toString() {
    return this.valueOf();
  };
  this.toUpperCase = function toUpperCase() {
    /*
     * The logic below is sound, but requires both a working charCodeAt
     * function and a working fromCharCode function.
     * Also, this will only work for 7-bit ASCII characters, not the full
     * range of Unicode characters.
     */
    var i = 0,
      mask = 32, //fifth least-significant bit determines case of letter, 1 for upper, 0 for lower.
      character = '',
      charCode = '',
      uppercase = '';
    for (i = 0; i < this.asArray.length; i += 1) {
      character = this.asArray[i];
      charCode = character.charCodeAt(0);
      if (charCode >= 97 && charCode <= 122) {
        //lowercase are 97-122
        charCode &= ~mask; //set fifth bit least-significant bit to 0.
        uppercase += this.fromCharCode(charCode);
      } else {
        //not a lowercase letter
        uppercase += character;
      }
    }
    return uppercase;
  };
  this.valueOf = function valueOf() {
    return this.substring(0);
  };
  //define HTML wrapper methods
  this.anchor = function anchor(name) {
    return '<a name="' + name + '">' + this.toString() + '<\/a>';
  };
  this.big = function big() {
    return '<big>' + this.toString() + '<\/big>';
  };
  this.blink = function blink() {
    return '<blink>' + this.toString() + '<\/blink>';
  };
  this.bold = function bold() {
    return '<b>' + this.toString() + '<\/b>';
  };
  this.fixed = function fixed() {
    return '<tt>' + this.toString() + '<\/tt>';
  };
  this.fontcolor = function fontcolor(color) {
    return '<font color="' + color + '">' + this.toString() + '<\/font>';
  };
  this.fontsize = function fontsize(size) {
    return '<font size="' + size + '">' + this.toString() + '<\/font>';
  };
  this.italics = function italics() {
    return '<i>' + this.toString() + '<\/i>';
  };
  this.link = function link(href) {
    return '<a href="' + href + '">' + this.toString() + '<\/a>';
  };
  this.small = function small() {
    return '<small>' + this.toString() + '<\/small>';
  };
  this.strike = function strike() {
    return '<strike>' + this.toString() + '<\/strike>';
  };
  this.sub = function sub() {
    return '<sub>' + this.toString() + '<\/sub>';
  };
  this.sup = function sup() {
    return '<sup>' + this.toString() + '<\/sup>';
  };
  //initialize MyString
  this.constructor(myString);
};

var x = new MyString("This is a new MyString");
console.log('length: ' + x.length);
console.log('charAt(3): ' + x.charAt(3));
//console.log('charCodeAt(2): ' + x.charCodeAt(2));
console.log('concat(" and ", " not an ", " actual string :)"): ' + x.concat(' and ', ' not an ', ' actual string :)'));
//console.log('fromCharCode(65): ' + x.fromCharCode(65));
//console.log('indexOf("i"): ' + x.indexOf('i'));
//console.log('lastIndexOf("i"): ' + x.lastIndexOf('i'));
//console.log('match(/is/): ' + x.match(/is/));
//console.log('replace("is", "at"): ' + x.replace('is', 'at'));
//console.log('search("is"): ' + x.search('is'));
console.log('slice(3, 6): ' + x.slice(3, 6));
//console.log('split(" "): ' + x.split(' '));
console.log('substr(3, 7): ' + x.substr(3, 7));
console.log('substring(3, 7): ' + x.substring(3, 7));
//console.log('toLowerCase(): ' + x.toLowerCase());
console.log('toString(): ' + x.toString());
//console.log('toUpperCase(): ' + x.toUpperCase());
console.log('valueOf(): ' + x.valueOf());
console.log('anchor("newAnchor"): ' + x.anchor('newAnchor'));
console.log('big(): ' + x.big());
console.log('blink(): ' + x.blink());
console.log('bold(): ' + x.bold());
console.log('fixed(): ' + x.fixed());
console.log('fontcolor("#FF173D"): ' + x.fontcolor('#FF173D'));
console.log('fontsize("18px"): ' + x.fontsize('18px'));
console.log('italics(): ' + x.italics());
console.log('link("http://www.stackoverflow.com"): ' + x.link('http://www.stackoverflow.com'));
console.log('small(): ' + x.small());
console.log('strike(): ' + x.strike());
console.log('sub(): ' + x.sub());
console.log('sup(): ' + x.sup());
