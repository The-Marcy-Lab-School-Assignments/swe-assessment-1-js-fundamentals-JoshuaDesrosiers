# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1

* This function throws a `Reference` error *



```js 
const react = (isReuben) => {
  if (isReuben) {
    let currentStatus = 'Everything is just fine';
  } else {
    let currentStatus = 'Time to panic.'
  }
  
  console.log(currentStatus);
}

react(true);
```

But why?

At first glance its easy to assume this function would work. It has all the proper syntax and a clear flow, but what is wrong?

Well take a look at lines 3 & 5... What do you notice? In the `if` and `else` blocks we define a currentStatus variable.

The key here is scope...

---
---
**
Scope describes the domain in which the data in our code exists. Brackets initialize a new domain, where variables created inside stay inside, but recources created in an upper level domain remain accessable.

---
---
# 
So what would a corrected version look like?

```js 
const react = (isReuben) => {
    // initialize with 'global' scope WITHIN our function
    let currentStatus
  if (isReuben) {
    // assign normally
    currentStatus = 'Everything is just fine';
  } else {
    // assign normally
    currentStatus = 'Time to panic.'
  }
  
  console.log(currentStatus);
}

react(true);
```




### Question 2

```js
let bestPlayer = { name: "Lebron James" };
let theGOAT = bestPlayer;
bestPlayer.name = "Michael Jordan";
console.log(theGOAT.name);
```

We can expect the output of our code to be:

```js
Michael Jordan
```

But why?

Well lets look at it like this. Variables are pointers to memory, our functions, and our code help mutate and change these memory blocks.

When we create a variable and set it to another instead of it copying the original it now points to the same memory as the original and becomes an `alias` essentially.

To actually change it we can use `structuredClone` or `{...object}` (spread operater) both methods allow you to duplicate the contents of an array, just remember spread is shallow, and structuredClone is deep.


### Question 3

```js
const theHustler = 'Laisha';

const shoutOut = () => {
  const theHustler = 'Paul';
  console.log(`${theHustler} is the hardest working person in the room.`);
}

shoutOut();
console.log(`${theHustler} is also the hardest working person in the room.`);
```

we can expect this code to output

```
Paul is the hardest working person in the room.
Laisha is also the hardest working person in the room.
```

Function scope is like 'setting' logic. There are many people named joshua in the whole world and people at home know other Joshuas, but when im at home and my mom calls for 'Joshua' everyone knows to point at me.

Similarly in `shoutOut` javascript looks for the most relevant of `theHustler` which is the `theHustler` variable defined in its own domain or scope.

### Question 4

Rest parameters are incredibly useful for scaling algorithms

Without sum... something like this:

```js
sum(1, 2, 10); // 13
sum(5); // 5
sum(100, 200, 800, 1, 1, 1); // 1103;
```

Would need a function for every amount we want to add.

```js
sum3(1, 2, 10); // 13
sum3(2,3,44,4)//error
sum1(5); // 5
sum6(100, 200, 800, 1, 1, 1); // 1103;
```

Rest param example:

```js
const sum = (...args) => {
sum=0;
for(let item of args) sum+=item
return item
}

```

With rest we wont need to use an array to make our sum function we can pass as many numbers as arguments in our function call, and we will be able to iterate through our args easily.

### Question 5

Scope is like a **domain** if you have superpowers and can create your own domain, people outside of your domain cant access the things you create in it, however you can access things in the outside world.

Scope describes the domain in which the data in our code exists. Brackets initialize a new domain, where variables created inside stay inside, but recources created in an upper level domain remain accessable.

feel free to look back at question 1 for an example and explanation!

### Question 6

Coders are often referred to as lazy. but not in a bad way... in the best way possible. 

Coder laziness has given us the ability to use someone elses code to make our own over and over again, in node we have npm modules where as in python we have pip modules.

 Either way modules allow us to use or refrence code from another source or file.

The main reason you'd want to use a module is to not reinvent the wheel. If code is made for you already why do it all over again. especially for larger more tedious tasks.

you can also use it to isolate context between files

```js
const floodFill(x,y,ctx){
...
}
const fillCell(x,y,ctx){
...
}
// this is how you export multiple
module.exports={floodFill,fillCell}

// for just one :
// module.exports=floodFill
```

```js
// this is for many:
const {floodFill,fillCell} = require('./drawFuncs')
// for just one:
// const floodFill= require('./drawFuncs')

...
fillCell(20,30,canvas.getContext2D())
```

In this example we keep our drawing functions seperate from our app or main file to isolate the contexts and keep our file organized. That way debugging is much easier and scaling and sharing code is muche easier as well.

### Question 7

```js
const removeLastPurely = (arr) => {
  const arr = [...arr];
  arrCopy.pop();
  return arrCopy;
}

const fruits = ['apple', 'banana', 'cherry', 'date'];
const fruitsMinusOne = removeLastFrom(fruits);

```

Fruits will remain the same

and `fruitsMinusOne` will be :

```js
['apple', 'banana', 'cherry']
```

This is simply because of our spread operater, as explained before, we made a copy of our array and changed the copy, not the original.

### Question 8

I would use an array of objects:

This makes the items indexable so its easy to manage as well as the fact that the items will be able to have information like `variation`,`orderCount`, `isAvailableWithPrime` this flow allows us to manipulate the data in a way that makes sense with the flow of the site:

- pushing items to the carts: adds to bottom of cart

- setting orderCount of item: clicking + on item from cart

it just makes things more practical

```js
isLoggedIn = false;
userCart = null;
browserCachedCart=[
    {name:'delicious shampoo',
     id: 456764564,
     orderCount:2,
     isAvailableWithPrime:false,
     variation: ['base','spahgetti']
    },
    {name:'stinky perfume',
     id: 4532992,
     orderCount:1,
     isAvailableWithPrime:false,
     variation: ['extra stinky']
    },
    {name:'fake nike shoes',
     id: 56765678,
     orderCount:2,
     isAvailableWithPrime:true,
     variation: ['base','grey']
    },
]
```

This flow not only makes the most sense but makes our workflow smooth and easy.


