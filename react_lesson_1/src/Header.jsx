import FAQ from "./FAQ"
function Header()
{
    return(
        <div>
            <h1>Hello This is header section, Select a module</h1>
            <FAQ text="What is the best programming language"/>
            <FAQ text="C#"/>
            <FAQ text="JAVA"/>
        </div>
    )
}

export default Header