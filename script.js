/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

let arr2=[
  {id:4,name:"sai",age:"20",profession:"frontend developer"},
  {id:5,name:"tom",age:"21",profession:"backend developer"},
  {id:6,name:"jerry",age:"22",profession:"full stack developer"}
]

function PrintDeveloperbyMap() {
  //Write your code here , just console.log

  arr.map((values)=>{
     if(values.profession==="developer"){
      console.log(values)
     }
  })
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((values)=>{
    if(values.profession==="developer"){
      console.log(values);
    }
  })
}

function addData() {
  //Write your code here, just console.log
  arr.push({id:4,name:"susan",age:"20",profession:"intern"});
  console.log(arr)
}

function removeAdmin() {
  //Write your code here, just console.log
  arr=arr.filter(values=>values.profession!=="admin");
  console.log(arr)
}

function concatenateArray() {
  //Write your code here, just console.log
  let finalArray=arr.concat(arr2);
  console.log(finalArray)
}
