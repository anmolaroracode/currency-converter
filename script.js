let msg = document.querySelector(".msg");
let input = document.querySelector("#input");
let button = document.querySelector("button");
let dropdown = document.querySelectorAll(".dropdown select");
let selectFrom = document.querySelector('#from')
let initialToSelected = 'INR';
let fixele = selectFrom;
let userInput = '1';

for(select of dropdown){
    for(curCode in countryList){
      let newOption = document.createElement("option");
      newOption.innerText = curCode;
      select.append(newOption);
      if(select.id === 'from' && curCode === 'USD'){
        newOption.selected = "selected";
      }
      else if(select.id === 'to' && curCode === 'INR'){
        newOption.selected = "selected";
      }

    }
    select.addEventListener("change",(event)=>{
      if(event.target.id === 'from'){
        fixele = event.target;
      }
      else if(event.target.id === 'to'){
        initialToSelected = event.target.value;
      }
    calculate(fixele, initialToSelected, userInput);
    updateFlag(event.target);
    });

}
let updateFlag = (element)=>{
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newFlag = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newFlag;
 
};
button.addEventListener('click',(event)=>{
  event.preventDefault();
   userInput = input.value;
  if(userInput < 1 || userInput == ''){
    input.value = '1';
  }
  calculate(fixele, initialToSelected, userInput);
});

let calculate = async(element, initialToSelected, userInput)=>{
  let currency = element.value;
  let baseCurrUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency.toLowerCase()}.json`;
  let response =  await fetch(baseCurrUrl);
  let data = await response.json(); 
  let find = initialToSelected.toLowerCase();
  let finalResult = userInput*data[currency.toLowerCase()][find];
  msg.innerText = `${userInput} ${currency} = ${finalResult} ${initialToSelected}`;
}
