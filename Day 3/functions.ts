function welcome(){
     console.log("Welcome to Angular");
}

welcome();

function sum(x:number, y:number): number{
    return x + y;
}
let result = sum(2,5);
console.log(result);

let result1 = function (x:number, y:number): number {
	return x + y;
}

result1(10, 20);
console.log(result1);