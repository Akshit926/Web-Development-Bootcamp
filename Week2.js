console.log("hello world");
let a=10;
let b=5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

const fun1=function()
{
    console.log("hi Himanshu")
}
fun1()

const fun2= () => console.log("Hi vishu");
fun2()

const fun3()
{
    console.log("Hi Lokesh")
}
fun3()

const greet = () => console.log("hello");
const add = (a,b) => a+b;
console.log(add(2,7));

function printEvenNumbers(n)
{
    for(i=1;i<=n;i++){
        if(i%2 ==0){
            console.log(i)
        }
    }
}
printEvenNumbers(10)


