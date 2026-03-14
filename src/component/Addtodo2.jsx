function Addtodo2(){ 
    let todoName="BUY GROCERIES";
    let todoDate="2026-03-12";
  return   <div className="row kg-row" >
  <div className="col-6">
     {todoName} 
       </div>
     <div className="col-4">
      {todoDate} 
       </div>
    <div className="col-2">
    <button type="button" class="btn btn-danger kg-button">DELETE</button>
   </div>
 </div>


}
export default Addtodo2;