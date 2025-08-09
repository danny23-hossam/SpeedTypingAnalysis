let starttime;
let text=document.getElementById("text");
let words=document.getElementById("words");


    let quotes = [
  "Success is not final, failure is not fatal",
  "The only limit to our realization of tomorrow will be our doubts of today",
  "Don't watch the clock; do what it does. Keep going.",
  "The future belongs to those who believe in the beauty of their dreams",
  "Hardships often prepare ordinary people for an extraordinary destiny",
  "You don’t have to be great to start, but you have to start to be great",
  "The way to get started is to quit talking and begin doing",
  "Believe you can and you're halfway there",
  "It always seems impossible until it’s done",
  "Your time is limited, so don’t waste it living someone else’s life"
];

     let div=document.getElementById("time");
     let div2=document.getElementById("words");
    
     let date;
    function startfn(){
         let index=Math.floor(Math.random()*quotes.length);
         while(index>quotes.length){
            index=Math.floor(Math.random()*quotes.length);
         }
     text.innerHTML=quotes[index];
 
 let start=document.getElementById("start");
    
    date= new Date();
    
   
   
    }
     function endfn(){
        let typing=document.getElementById("typing").value;
        let words=typing.split(" ");
       if(typing===text.textContent){
let end=document.getElementById("end");
         let date2=new Date();
       
      
         let time=(date2-date)/1000;
         div.classList="div";
     div.textContent="time to finish is "+time;
     div2.classList="div";
     div2.textContent="number of words is "+words.length;
         
       }
       else{
        alert("you entered a wrong text")
       }
        
    }