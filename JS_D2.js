let nums = [1,2,3,4,5,6];
nums.push(7);
for(let i=0;i<nums.length;i++) {console.log(nums[i]);}
console.log("\n")
nums.pop();
for(let i=0;i<nums.length;i++) {console.log(nums[i]);}
console.log("\n")
console.log(nums.map(n=>n*2));
console.log(nums.filter(n=>n%2==0));
console.log(nums.reduce((a,b)=>a+b,0));

let person2 = {name : "Himanshu",age:91,city:"Jalgaon"};
let {name,age}=person2;
console.log(name,age);
let updatedPerson={...person2,country:"India"};
console.log(updatedPerson.name);
let{city,rest}=person2;
console.log(city);

function hello() {
  let elements = document.getElementsByClassName("a");
  for (let i = 0; i < elements.length; i++) {
    elements[i].innerHTML = "hi himanshu";
  }
}


let newh=document.createElement("h1");
newh.textContent="Welcome";
document.body.appendChild(newh);

