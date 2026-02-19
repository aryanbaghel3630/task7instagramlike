

let arr=[ {
    team : 'mi' ,
    captain:'rohit' ,
    primarycolor:'blue',
    secondarycolor:'orange',
},
{
    team : 'rcb' ,
    captain:'virat' ,
    primarycolor:'red',
    secondarycolor:'orange',
},
{
    team : 'csk' ,
    captain:'ms' ,
    primarycolor:'yellow',
    secondarycolor:'blue',
},
{
    team : 'rr' ,
    captain:'rohit' ,
    primarycolor:'pink',
    secondarycolor:'skyblue',
},
    ];
    let main = document.querySelector('main')
     let h1 = document.querySelector('h1')
      let h2 = document.querySelector('h2')

       //var num = Math.floor(Math.random()*arr.length) ;
      h2.addEventListener('click' ,function(){
    var num = Math.floor(Math.random()*arr.length);
    h1.innerHTML= arr[num].captain;
    main.style.backgroundColor = arr[num].secondarycolor;
    h2.innerHTML = arr[num].team ;
    h2.style.backgroundColor = arr[num].primarycolor
      }
    
    )