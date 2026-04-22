//2.1 Fonctions simples
const sayHello = ()=> {
    console.log('Hello')
};

let sayMyName = (first, last) =>{
    console.log(first, last)
};

const sayMyAge =(age) =>  { 
    console.log('You are ' + age + ' years old')
   
};

// const sayMyAge = function(age)  {
//     console.log('You are ' + age + ' years old')
// };

sayHello();
sayMyName('tests', 'Crok');
sayMyAge(23);

//----------------------//
//2.2 this

let object = {
    color: 'red',
    shape: 'circle',
    threeDimensions: false,
    showThis:() => {
        console.log(this)
    }
};

object.showThis()  ;

//----------------------//
//2.3 Application

const odile  = {
    name: {
        first: 'Odile',
        last: 'Crok'
    },
    age: 29,
    sayHello: () => {
    console.log("hello")
   },
   sayMyAge()  {

    console.log(this.age)
   },

   sayMyName () {
    console.log(this.name.first +" Son nom "+ this.name.last)

   }


};

odile.sayHello() 
odile.sayMyName()
odile.sayMyAge()
