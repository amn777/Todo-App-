import AppName from './component/AppName';
import './App.css';
import Addtodo1 from './component/Addtodo1';
import Addtodo2 from './component/Addtodo2';
import Addtodo3 from './component/Addtodo3';
function App(){
return (
<div className='Todo-container '>
 <AppName/>
 <Addtodo1 />
 <div className='items-container'>
 <Addtodo2 />
 <Addtodo3 />

</div>

 </div>

);
}
export default App;



