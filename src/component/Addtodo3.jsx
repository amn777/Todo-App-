function Addtodo3(){
    let todoName="GO TO GYM";
    let tododate="2026-03-12";
    return <div className="row kg-row" >
  <div className="col-6">
      {todoName} 
       </div>
     <div className="col-4">
      {tododate} 
       </div>
    <div className="col-2">
    <button type="button" class="btn btn-danger kg-button">DELETE</button>
   </div>
 </div>
}
export default Addtodo3;