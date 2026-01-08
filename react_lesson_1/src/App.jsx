import Navbar from "./NavBar";
import Header from "./Header";
import Footer from "./footer";
import Counter from "./use_State/Counter"
import Todolist from "./tds/Todolist"
function App() {
  return(
    <div className="main"> 
      <Navbar/>
      <Header/>
      <Counter />
      <Todolist />
      <Footer/> 
    </div>
  )

}

export default App;
