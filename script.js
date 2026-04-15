let turn = 0;
let counter = 0;
arrGrid =[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]] ;   
const con = document.querySelector(".con") ;
const dlg =document.querySelector(".output") ;


con.addEventListener("click", (e) =>{
if (e.target !=con){
    if (e.target.textContent ==""){ turn++ ; } 
    
    e.target.style.color ="#5a5858" ;
    e.target.textContent ="T";  
    let out =new Grid(parseInt(e.target.className),turn) ;
    e.target.style =out.rotate;         
    dlg.textContent  =out.won ;

}
})

function clear(){
     con.querySelectorAll("div").forEach((e) =>{
        e.textContent ="";
    })
    arrGrid =[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]] ;
    turn = 0;
    counter = 0 ;
     dlg.textContent  ="";
}

const restartb = document.querySelector(".restartb") ;
restartb.addEventListener("click", () =>{
   clear();
})



function Grid(cell,turn){                 
    let outp ="";
    let row =0;
    let col =0 ;    
  if (turn % 2 !=0){         //T (x)

                                                                    //grid / 3 =+1
    if (cell % 3 ==0){row =Math.floor(cell / 3);} else {row =Math.floor(cell /3)+1 ;} 
    if (cell % 3 ==0){col =3;} else {col =cell % 3;}
    arrGrid[row-1][col-1] ="x";
    this.rotate ="transform: none" ;
    if (turn >=5){
    for (let i=0; i<arrGrid.length; i++){
        for (let r=0; r<arrGrid.length; r++){
            if (arrGrid[i][r] =="x"){
                 if ((arrGrid[i][r] ==arrGrid[i][r+1]) && (arrGrid[i][r] ==arrGrid[i][r+2])){
                // this.won=arrGrid[i][r] ;
                this.won ="T WON";
               
                }                                               //col
                if ((arrGrid[i][r] ==arrGrid[i+1][r]) && (arrGrid[i][r] ==arrGrid[i+2][r])){
                // this.won=arrGrid[i][r] ;
                this.won ="T WON";
                
                }
                if ((arrGrid[i][r] ==arrGrid[i+1][r+1]) && (arrGrid[i][r] ==arrGrid[i+2][r+2])){
                // this.won=arrGrid[i][r] ;
                this.won ="T WON";
             
                }
            } ///////to make sure no false conditions because of double size array ;
        }
    }
}

} else { //upside down T (o)                                    
    if (cell % 3 ==0){row =Math.floor(cell / 3);} else {row =Math.floor(cell /3)+1 ;} 
    if (cell % 3 ==0){col =3;} else {col =cell % 3;}
    arrGrid[row-1][col-1] ="o";
    this.rotate ="transform: rotateX(180deg)" ;
     if (turn >=6){
    for (let i=0; i<arrGrid.length; i++){
        for (let r=0; r<arrGrid.length; r++){       ///row                                                                
                if (arrGrid[i][r] =="o"){
                 if ((arrGrid[i][r] ==arrGrid[i][r+1]) && (arrGrid[i][r] ==arrGrid[i][r+2])){
                // this.won=arrGrid[i][r] ;
                this.won ="UPSIDE DOWN T WON";
                
                }                                               //col
                if ((arrGrid[i][r] ==arrGrid[i+1][r]) && (arrGrid[i][r] ==arrGrid[i+2][r])){
                // this.won=arrGrid[i][r] ;
                this.won ="UPSIDE DOWN T WON";
               
                }                           //diag
                 if ((arrGrid[i][r] ==arrGrid[i+1][r+1]) && (arrGrid[i][r] ==arrGrid[i+2][r+2])){
                // this.won=arrGrid[i][r] ;
                this.won ="UPSIDE DOWN T WON";
                
                }
            } ///////to make sure no false conditions because of double size array ;
        }
    }

}

    }

if ((turn ==9) && (won =="")){
    this.won ="Draw" ;
}



 this.transform =arrGrid ;
}

