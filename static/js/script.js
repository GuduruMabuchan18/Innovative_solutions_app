function openProject(type) {
    let data = {};
    let title = "";
    let desc = "";

    if (type === "health") {
        title = "Healthcare Projects";
        desc = "Real-world healthcare projects:";
        data = [
            "AI Disease Prediction",
            "Hospital Appointment System",
            "Patient Monitoring App"
        ];
    }

    if (type === "finance") {
        title = "Finance Projects";
        desc = "Smart finance projects:";
        data = [
            "Stock Price Predictor",
            "Budget Tracker",
            "Loan Prediction System"
        ];
    }

    if (type === "entertainment") {
        title = "Entertainment Projects";
        desc = "Innovative entertainment ideas:";
        data = [
            "Movie Recommendation System",
            "Music Streaming App",
            "VR Game"
        ];
    }

    if (type === "retail") {
        title = "Retail Projects";
        desc = "Smart retail projects:";
        data = [
            "AI Inventory Manager",
            "Online Store Chatbot",
            "Customer Analytics"
        ];
    }

    /* Show below card */
    const section = document.getElementById(type + "-projects");
    let listHtml = "<ul>";
    data.forEach(item => {
        listHtml += `<li>${item}</li>`;
    });
    listHtml += "</ul>";
    section.innerHTML = listHtml;

    /* Show Popup */
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDescription").innerText = desc;

    const modalList = document.getElementById("modalList");
    modalList.innerHTML = "";
    data.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        modalList.appendChild(li);
    });

    document.getElementById("projectModal").style.display = "block";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}
