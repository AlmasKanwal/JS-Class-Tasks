//  =========== Show or Hide List ===========  
function showList() {
    var list = `
        <ul>
            <li>Biryani</li>
            <li>Pasta</li>
            <li>Pizza</li>
            <li>Chicken Tikka</li>
            <li>Fries</li>
        </ul>

        <button class="remove-btn" onclick="removeList()">Remove Food List</button>
    `;

    document.getElementById("list").innerHTML = list;
}

function removeList() {
    var list = `
        <button onclick="showList()">Show Food list</button>
    `;
    document.getElementById("list").innerHTML = list;
}


// =========== Copy Text to Clipboard ===========
function copyText() {
    var copy = document.getElementById("secPara");
    navigator.clipboard.writeText(copy.innerText);
    alert("Text copied to clipboard!");  
    console.log(`Copied Text: \n\n ${copy.innerText}`);     
}
        