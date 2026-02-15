const message = 'Akshit'
document.querySelector('#header').innerHTML = message
console.log(message)
let butt = document.getElementById('butt')


function click1()
{
let a =document.getElementById("hello");
a.style.color="red";
a.style.backgroundColor="blue";
}
async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await response.json(); // works here because it’s real JSON
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
}

fetchData();

class Person{
    constructor(name) {
        this.name = name;
    }
    greet()
    {
        console.log(`Hello, I am ${this.name}`);
    }
}
const p1=new Person ("Akshit");
p1.greet();