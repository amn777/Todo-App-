function Addtodo1(){
    return (
        <div className="container ">
        <div className="row kg-row" >
            <div className="col-6">
                <input type='text' placeholder = "enter your todo"></input>   
            </div>
            <div className="col-4">
                <input type='date' ></input>   
            </div>
            <div className="col-2">
                <button type="button" class="btn btn-success kg-button">ADD</button>
            </div>
        </div>
        </div>
    );
}
export default Addtodo1;
