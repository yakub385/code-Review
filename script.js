function reviewCode(){

let code = document.getElementById("codeInput").value;

let result = "";
let lines = code.split("\n");

// Check missing class
if(!code.includes("class")){
result += "Error: Class declaration is missing.<br>";
}

// Check main method
if(!code.includes("main")){
result += "Error: main method is missing.<br>";
}

// Check correct main syntax
if(code.includes("main") && !code.includes("String[] args")){
result += "Warning: main method syntax may be incorrect.<br>";
}

// Check braces count
let openBraces = (code.match(/{/g) || []).length;
let closeBraces = (code.match(/}/g) || []).length;

if(openBraces !== closeBraces){
result += "Error: Curly braces { } may be mismatched.<br>";
}

// Check missing semicolon line by line
for(let i=0;i<lines.length;i++){

let line = lines[i].trim();

if(line !== "" &&
!line.endsWith(";") &&
!line.endsWith("{") &&
!line.endsWith("}") &&
!line.startsWith("for") &&
!line.startsWith("if") &&
!line.startsWith("while") &&
!line.startsWith("public") &&
!line.startsWith("class")
){
result += "Possible missing semicolon at line " + (i+1) + "<br>";
}

}

if(result === ""){
result = "AI Analysis: Code structure looks good.";
}

document.getElementById("output").innerHTML = result;

}