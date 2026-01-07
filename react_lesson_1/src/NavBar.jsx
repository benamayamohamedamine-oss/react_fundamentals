import NavBarItem from "./NavBarItem"
function Navbar()
{
    return <div>
        <nav>
            <NavBarItem item = "Home" className="item"/>
            <NavBarItem item = "Contact us" className="item-2"/>
            <NavBarItem item = "about" className="item-3"/>
        </nav>
    </div>
}
export default Navbar 