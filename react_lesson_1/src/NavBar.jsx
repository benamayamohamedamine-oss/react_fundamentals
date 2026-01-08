import NavBarItem from "./NavBarItem/NavBarItem"
function Navbar()
{
    const navBar_elements = [
    {
        item : "Home",
        className : "item"
    },                
    {
        item : "Contact us",
        className : "item-2"
    },
    {
        item : "about",
        className : "item-3"
    },        
    ]
    
    return <div>
        <nav>
            {navBar_elements.map((e) => 
            {
                return <NavBarItem item={e.item} className={e.className}/>
            })}
        </nav>
    </div>
}
export default Navbar 