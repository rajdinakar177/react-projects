
function customRender(reactElement, mainContainer) {
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    for (const prop in reactElement.props) {

     //   console.log(reactElement.props[prop])
        if (prop === "children") continue;

        domElement.setAttribute(prop, reactElement.props[prop])  //“Go inside props and get the value of whatever prop is currently holding.”

    }
    mainContainer.appendChild(domElement)
}
const reactElement = {
    type: "a",
    props: {
        href: "https://www.google.com//",
        target: "_blank"
    },
    children: "Click Me"
}


const mainContainer = document.getElementById('root')


customRender(reactElement, mainContainer)
