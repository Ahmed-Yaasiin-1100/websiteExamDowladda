let name = "";
let dugsiga = "";
let celcelis = "";
let goaan = "";

let allDugsiga = ["Xamar JaJab", "Hoyga Xamar","20 December","21 Octoober","Ex Aqoon Darsi","Sahaab","Turkish Macaarif","Maxamuud Mire","Imaam Shaafici","Raago Ugaad",] 
let allGoaan = ['Gudbay','Haray']
let allCelcelis = ["A+","A","A-","B+","B","B-","C+","C","C-","E","F"]



let  goaan1 = document.querySelector("#goaan");


let final = document.querySelector(".final");

function imtixan2025(){

    let input = document.getElementById("input").value

    if(input === "som001"){
        som001()
    }else if (input === "som002"){
        som002()
    }else if(input === "som003"){
        som003()
    }else if(input === "som004"){
        som004()
    }else if(input === "som005"){
        som005();
    }
    else{
        alert("Majiro Rool Numberkaan");
    }

   
    document.getElementById("role").textContent = input;
    document.getElementById("name").textContent = name;
    document.getElementById("dugsiga").textContent = dugsiga;
    document.getElementById("Celceliska").textContent = celcelis;
    // document.getElementById("goaan").textContent =  goaan;
    goaan1.textContent = goaan;

     document.getElementById("Tarbiyo").textContent = Tarbiyo;
     document.getElementById("Juqraafi").textContent = Juqraafi;
     document.getElementById("Soomali").textContent = soomali;
     document.getElementById("Carabi").textContent = Carabi;
     document.getElementById("Math").textContent = Math;
     document.getElementById("Biology").textContent = Biology;
     document.getElementById("Physics").textContent = Physics;
     document.getElementById("Taariiq").textContent = Taariiq;
     document.getElementById("Business").textContent = Business;
     document.getElementById("Technology").textContent = Technology;
     document.getElementById("Chemistry").textContent = Chemistry;
     document.getElementById("English").textContent = English;

}


function som001(){
     
    name = "Nasro Mahamed Cilmi";
    dugsiga = allDugsiga[5];
    celcelis = allCelcelis[2];
    goaan1.style.color = "#007bff"
    goaan = allGoaan[0];

    Tarbiyo = allCelcelis[0]
    Juqraafi = allCelcelis[4]
    soomali = allCelcelis[5]
    Carabi = allCelcelis[6]
    Math = allCelcelis[3]
    Biology = allCelcelis[1]
    Physics = allCelcelis[1]
    Taariiq = allCelcelis[1]
    Business = allCelcelis[1]
    Technology = allCelcelis[1]
    Chemistry = allCelcelis[1]
    English = allCelcelis[1];
    final.style.display = "block";
      
}


function som002(){
    name = "Xuseen Daahir cilmi";
    dugsiga = allDugsiga[8];
    celcelis = allCelcelis[4];
    goaan = allGoaan[0];
    goaan1.style.color = "#007bff"
    Tarbiyo = allCelcelis[3]
    Juqraafi = allCelcelis[4]
    soomali = allCelcelis[7]
    Carabi = allCelcelis[7]
    Math = allCelcelis[6]
    Biology = allCelcelis[3]
    Physics = allCelcelis[1]
    Taariiq = allCelcelis[3]
    Business = allCelcelis[7]
    Technology = allCelcelis[8]
    Chemistry = allCelcelis[4]
    English = allCelcelis[5];
    final.style.display = "block";
    
}

function som003(){
    name = "Xirsi Ahmed Amiin ";
    dugsiga = allDugsiga[2];
    celcelis = allCelcelis[0];
    goaan = allGoaan[0];
    goaan1.style.color = "#007bff"

    Tarbiyo = allCelcelis[0]
    Juqraafi = allCelcelis[4]
    soomali = allCelcelis[5]
    Carabi = allCelcelis[6]
    Math = allCelcelis[3]
    Biology = allCelcelis[1]
    Physics = allCelcelis[1]
    Taariiq = allCelcelis[1]
    Business = allCelcelis[1]
    Technology = allCelcelis[1]
    Chemistry = allCelcelis[1]
    English = allCelcelis[1];
    final.style.display = "block";
    
}

function som004(){
    name = "Suheyb Afrax Aadan";
    dugsiga = allDugsiga[2];
    celcelis = allCelcelis[9];
    goaan = allGoaan[1];
    goaan1.style.color = "red"

    Tarbiyo = allCelcelis[9]
    Juqraafi = allCelcelis[8]
    soomali = allCelcelis[9]
    Carabi = allCelcelis[7]
    Math = allCelcelis[9]
    Biology = allCelcelis[9]
    Physics = allCelcelis[9]
    Taariiq = allCelcelis[8]
    Business = allCelcelis[8]
    Technology = allCelcelis[9]
    Chemistry = allCelcelis[6]
    English = allCelcelis[1];
    final.style.display = "block";
    
}

function som005(){
    name = "Yasin Abukar Cumar";
    dugsiga = allDugsiga[6];
    celcelis = allCelcelis[10];
    goaan = allGoaan[1];
    goaan1.style.color = "red"
    Tarbiyo = allCelcelis[9];
    Juqraafi = allCelcelis[8];
    soomali  = allCelcelis[7];
    Carabi  = allCelcelis[9];
    Math  = allCelcelis[9];
    Biology = allCelcelis[0];
    Physics = allCelcelis[9];
    Taariiq = allCelcelis[9];
    Business = allCelcelis[9];
    Technology = allCelcelis[9];
    Chemistry = allCelcelis[8];
    English = allCelcelis[8];

    final.style.display = "block"
}

