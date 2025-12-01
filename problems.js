 // 1. Print all even numbers from 0 – 10
 let arr = [1,2,3,4,5,6,7,8,9,10]

        for (let i = 0; i < arr.length; i++) {
            arr[i]%2 === 0 ? arr[i] : false
        }
      
        

 // 2. Print a table containing multiplication tables
let val = 2

         for (let i = 1; i <= 10; i++) {
            i,'x',val,'=',i*val
        }

 // 3. Create a length converter function
  let length = 3, unit='cm to mm';

  switch(unit){ 
    case "cm to mm" : length * 10 ,'mm'; 
    break;
    case "m to cm" : length*100,'cm';
    break;
    case "km to m" : length*1000,'m';
    break;
  }

 // 4. Calculate the sum of numbers within an array
 let sumArr = [1,2,3,4,5,6,7]

  let sum = sumArr.reduce((a,b)=>{
   return a+b
  },0)

  console.log(sum);
  
  
  
 // 5. Create a function that reverses an array
let arrReverse = [1,2,3,4,5,6,7,8,9,10]
let reverse = ()=>{
 for(let i=0;i>=arrReverse.length;){}
}   
 // 6. Sort an array from lowest to highest
 // 7. Create a function that filters out negative numbers
 // 8. Remove the spaces found in a string
 // 9. Return a Boolean if a number is divisible by 10
 // 10. Return the number of vowels in a string
 // 11. Create a function that finds the maximum number in an array
 // 12. Check if a string is a palindrome

